import { fromMarkdown } from 'mdast-util-from-markdown';
import { frontmatter } from 'micromark-extension-frontmatter';
import { frontmatterFromMarkdown } from 'mdast-util-frontmatter';
import { parseDocument } from 'yaml';
import { documentSchema, metadata, sections, fields, type Diagnostic, type RecordData } from './contract';

type Node = { type: string; value?: string; depth?: number; children?: Node[]; position?: { start: { line: number; column: number } } };
export function prose(node: Node): string {
  if (['code', 'inlineCode', 'blockquote', 'html'].includes(node.type)) return '';
  if (node.type === 'text') return node.value ?? '';
  return (node.children ?? []).map(prose).join(['list', 'listItem', 'root'].includes(node.type) ? '\n' : '');
}
export function parse(source: string, file: string) {
  const diagnostics: Diagnostic[] = [];
  const locations = new Map<string, Node>();
  const add = (code: string, message: string, node?: Node, record?: string) => diagnostics.push({ code, message, file, line: node?.position?.start.line ?? 1, column: node?.position?.start.column ?? 1, ...(record ? { record } : {}) });
  const ast = fromMarkdown(source, { extensions: [frontmatter(['yaml'])], mdastExtensions: [frontmatterFromMarkdown(['yaml'])] });
  const nodes = ast.children as Node[];
  const header = nodes[0];
  if (header?.type !== 'yaml' || header.position?.start.line !== 1) {
    add('metadata.missing', 'Start the document with YAML front matter');
    return { data: undefined, diagnostics, locations };
  }
  const yaml = parseDocument(header.value ?? '', { uniqueKeys: true });
  for (const error of [...yaml.errors, ...yaml.warnings]) {
    diagnostics.push({ code: error.code === 'DUPLICATE_KEY' ? 'yaml.key.duplicate' : 'yaml.invalid', message: error.message, file, line: (error.linePos?.[0]?.line ?? 1) + 1, column: error.linePos?.[0]?.col ?? 1 });
  }
  if (diagnostics.length) return { data: undefined, diagnostics, locations };
  let meta: any;
  try { meta = yaml.toJS({ maxAliasCount: 0 }); } catch { add('yaml.alias', 'Use explicit metadata values instead of aliases'); }
  const kind = meta?.kind as keyof typeof metadata;
  if (!(kind === 'spec' || kind === 'plan')) {
    add('metadata.kind', 'Set kind to spec or plan');
    return { data: undefined, diagnostics, locations };
  }
  const validMeta = metadata[kind].safeParse(meta);
  if (!validMeta.success) for (const issue of validMeta.error.issues) add('metadata.invalid', `${issue.path.join('.')}: ${issue.message}`, header);
  const body: Record<string, string | RecordData[]> = {};
  let section: string | undefined;
  let current: RecordData | undefined;
  let activeField: string | undefined;
  let lastOrder = -1;
  const ids = new Set<string>();
  for (const node of nodes.slice(1)) {
    if (node.type === 'heading') {
      const title = prose(node).trim();
      if (node.depth === 2) {
        current = undefined; activeField = undefined; section = title;
        const order = (sections[kind] as readonly string[]).indexOf(title);
        if (order < 0) { add('section.unknown', `Use only ${sections[kind].join(', ')}`, node); section = undefined; continue; }
        if (title in body) { add('section.duplicate', `Keep one ${title} section`, node); section = undefined; continue; }
        if (order < lastOrder) add('section.order', `Put sections in this order: ${sections[kind].join(', ')}`, node);
        lastOrder = order;
        body[title] = title in fields ? [] : '';
        locations.set(title, node);
      } else if (node.depth === 3 && section && section in fields) {
        const prefix = { Requirements: 'R', Decisions: 'D', Steps: 'S' }[section];
        const match = new RegExp(`^(${prefix}[1-9][0-9]*) [-—] (.+)$`).exec(title);
        current = undefined; activeField = undefined;
        if (!match) { add('record.heading', `Use ${prefix}<number> - <title>`, node); continue; }
        if (ids.has(match[1]!)) add('record.duplicate', `Use a unique ID: ${match[1]}`, node, match[1]);
        ids.add(match[1]!);
        current = { id: match[1]!, title: match[2]!, fields: {} };
        (body[section] as RecordData[]).push(current);
        locations.set(current.id, node);
      } else add('heading.invalid', 'Use level-two sections and level-three record headings; put the document title in YAML', node);
      continue;
    }
    // Examples and quotations are never contract data.
    if (['code', 'blockquote', 'html'].includes(node.type)) continue;
    if (!section) { if (prose(node).trim()) add('body.unscoped', 'Put prose in a declared section', node); continue; }
    if (!(section in fields)) { body[section] += (body[section] ? '\n' : '') + prose(node); continue; }
    if (!current) { add('record.missing', 'Add a record heading before its fields', node); continue; }
    const first = node.children?.[0];
    if (node.type === 'paragraph' && first?.type === 'strong' && prose(first).endsWith(':')) {
      const label = prose(first).slice(0, -1);
      if (!(fields[section as keyof typeof fields] as readonly string[]).includes(label)) { add('record.field.unknown', `Unknown field ${label}`, node, current.id); activeField = undefined; continue; }
      if (label in current.fields) add('record.field.duplicate', `Keep one ${label} field`, node, current.id);
      activeField = label;
      current.fields[label] = prose({ type: 'paragraph', children: node.children!.slice(1) }).trim();
      locations.set(`${current.id}.${label}`, node);
    } else if (activeField && ['paragraph', 'list'].includes(node.type)) {
      current.fields[activeField] += '\n' + prose(node);
    } else add('record.field.missing', 'Introduce record content with a bold field label', node, current.id);
  }
  for (const [name, value] of Object.entries(body)) {
    if (!Array.isArray(value)) continue;
    for (const item of value) {
      for (const label of fields[name as keyof typeof fields]) {
        if (!item.fields[label]?.trim()) add('record.field.missing', `Add a nonempty ${label} field`, locations.get(item.id), item.id);
      }
      if (name === 'Requirements' && !/\bMUST(?: NOT)?\b/.test(item.fields.Statement ?? '')) add('requirement.normative', 'State the obligation using MUST or MUST NOT', locations.get(`${item.id}.Statement`), item.id);
    }
  }
  if (kind === 'spec' && validMeta.success) {
    const required = meta.outcome === 'defer' ? 'Open questions' : meta.outcome === 'no-change' ? 'Decisions' : 'Requirements';
    if (!body[required]) add('section.required', `Outcome ${meta.outcome} requires ${required}`);
    const assumptions = (meta.assumptions ?? []).map((a: any) => a.id);
    if (new Set(assumptions).size !== assumptions.length) add('assumption.duplicate', 'Use unique assumption IDs');
  }
  const candidate = { metadata: meta, sections: body };
  const checked = documentSchema.safeParse(candidate);
  if (!checked.success) add('document.structure', 'Supply all required sections and nonempty fields; remove placeholders and unknown fields');
  return { data: checked.success ? checked.data : undefined, diagnostics, locations };
}

export function validatePair(spec: ReturnType<typeof parse>, plan: ReturnType<typeof parse>, specFile: string, planFile: string) {
  const errors: Diagnostic[] = [];
  const add = (code: string, message: string, id?: string) => { const at = id ? plan.locations.get(id)?.position?.start : undefined; errors.push({ code, message, file: planFile, line: at?.line ?? 1, column: at?.column ?? 1, ...(id ? { record: id } : {}) }); };
  if (!spec.data || !plan.data) return errors;
  const s = spec.data, p = plan.data;
  if (s.metadata.kind !== 'spec' || p.metadata.kind !== 'plan') { add('document.kind', 'Select a spec and a plan of the correct kinds'); return errors; }
  if (!['proceed', 'change-course'].includes(s.metadata.outcome)) add('plan.outcome', 'Only proceed or change-course outcomes can have implementation plans');
  const requirements = new Set(('Requirements' in s.sections ? s.sections.Requirements ?? [] : []).map(r => r.id));
  const steps = p.metadata.steps;
  const ids = new Set(steps.map(s => s.id));
  const bodyIds = new Set(('Steps' in p.sections ? p.sections.Steps : []).map(s => s.id));
  if (ids.size !== steps.length) add('plan.step.duplicate', 'Use unique metadata step IDs');
  for (const id of new Set([...ids, ...bodyIds])) if (!ids.has(id) || !bodyIds.has(id)) add('plan.step.mismatch', `${id} must exist in both metadata and body`, id);
  const covered = new Set<string>();
  for (const step of steps) {
    for (const req of step.requires) { covered.add(req); if (!requirements.has(req)) add('plan.reference.missing', `${step.id} references absent ${req}`, step.id); }
    for (const dep of step.after ?? []) if (!ids.has(dep)) add('plan.dependency.missing', `${step.id} depends on absent ${dep}`, step.id);
  }
  for (const id of requirements) if (!covered.has(id)) add('plan.coverage.missing', `${id} has no implementing step`);
  const visiting = new Set<string>(), done = new Set<string>();
  const visit = (id: string, path: string[]) => {
    if (visiting.has(id)) { add('plan.dependency.cycle', [...path, id].join(' → '), id); return; }
    if (done.has(id)) return;
    visiting.add(id);
    for (const dep of steps.find(s => s.id === id)?.after ?? []) if (ids.has(dep)) visit(dep, [...path, id]);
    visiting.delete(id); done.add(id);
  };
  for (const id of ids) visit(id, []);
  return errors;
}
