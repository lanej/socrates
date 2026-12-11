import { stringify } from 'yaml';
import { fields, type RecordData } from './contract';
export function render(meta: object, body: Record<string, string | readonly RecordData[]>): string {
  return '---\n' + stringify(meta) + '---\n\n' + Object.entries(body).map(([section, value]) => {
    const content = typeof value === 'string' ? value : value.map(r => `### ${r.id} - ${r.title}\n\n` + fields[section as keyof typeof fields].map(f => `**${f}:** ${r.fields[f]}`).join('\n\n')).join('\n\n');
    return `## ${section}\n\n${content}`;
  }).join('\n\n') + '\n';
}
export function template(kind: 'spec' | 'plan') {
  const record = (id: string, section: keyof typeof fields) => ({ id, title: 'TODO', fields: Object.fromEntries(fields[section].map(f => [f, 'TODO'])) });
  return kind === 'spec'
    ? render({ kind, title: 'TODO', outcome: 'proceed' }, { Problem: 'TODO', Success: 'TODO', Requirements: [record('R1', 'Requirements')] })
    : render({ kind, title: 'TODO', spec: 'spec.md', steps: [{ id: 'S1', requires: ['R1'] }] }, { Steps: [record('S1', 'Steps')] });
}
export function example() {
  return {
    spec: render({ kind: 'spec', title: 'Risk transition classification', outcome: 'proceed' }, {
      Problem: 'Consumers cannot distinguish category transitions from score-only recalculations.',
      Success: 'Consumers can identify changed categories without treating unchanged categories as actionable.',
      Requirements: [
        { id: 'R1', title: 'Identify transitions', fields: { Statement: 'For assessments of the same parcel with different categories, the classifier MUST return the parcel ID and both categories.', Failure: 'A low-to-high fixture returns no transition, a wrong parcel ID, or incorrect categories.' } },
        { id: 'R2', title: 'Suppress unchanged categories', fields: { Statement: 'For assessments of the same parcel with the same category, the classifier MUST NOT return a transition even when scores differ.', Failure: 'A same-category fixture with different scores produces a transition.' } },
      ],
      Decisions: [{ id: 'D1', title: 'Separate classification from delivery', fields: { Choice: 'Use a pure function over two assessments.', Rationale: 'Delivery adapters can share classification without coupling it to queues or retries.', 'Reconsider when': 'Classification requires historical state beyond the two assessments.' } }],
    }),
    plan: render({ kind: 'plan', title: 'Implement risk transition classification', spec: 'spec.md', steps: [{ id: 'S1', requires: ['R1', 'R2'] }, { id: 'S2', requires: ['R1', 'R2'], after: ['S1'] }] }, {
      Steps: [
        { id: 'S1', title: 'Define fixtures', fields: { Action: 'Add transition and unchanged-category fixtures; assert parcel ID and categories.', Verify: 'An always-empty classifier fails the transition case; an always-emitting classifier fails the unchanged-category case.' } },
        { id: 'S2', title: 'Implement classification', fields: { Action: 'Implement the pure function selected in D1.', Verify: 'Both fixtures pass and inputs remain unchanged.' } },
      ],
    }),
  };
}
