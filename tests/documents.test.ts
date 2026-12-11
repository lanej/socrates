import { expect, test } from 'bun:test';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parse, validatePair } from '../src/documents';
import { example, template, render } from '../src/generate';
const pair = example();
const errors = (s: string) => parse(s, 'spec.md').diagnostics;
test('builds contract data from Markdown instead of returning raw prose', () => {
  const parsed = parse(pair.spec, 'spec.md');
  expect(parsed.diagnostics).toEqual([]);
  expect(parsed.data?.sections).toHaveProperty('Requirements.0.fields.Statement');
  expect(validatePair(parsed, parse(pair.plan, 'plan.md'), 'spec.md', 'plan.md')).toEqual([]);
});
test('rendering parsed data preserves the contract', () => {
  const original = parse(pair.spec, 'spec.md').data!;
  expect(parse(render(original.metadata, original.sections), 'spec.md').data).toEqual(original);
});
for (const [name, transform, code] of [
  ['weak obligation', (s: string) => s.replace('MUST return', 'SHOULD return'), 'requirement.normative'],
  ['inline code obligation', (s: string) => s.replace('MUST return', '`MUST` return'), 'requirement.normative'],
  ['duplicate YAML', (s: string) => s.replace('kind: spec', 'kind: spec\nkind: spec'), 'yaml.key.duplicate'],
  ['unknown metadata', (s: string) => s.replace('kind: spec', 'kind: spec\nversion: 2'), 'metadata.invalid'],
  ['empty failure', (s: string) => s.replace(/\*\*Failure:\*\*[^\n]+/, '**Failure:**'), 'record.field.missing'],
  ['duplicate heading', (s: string) => s.replace('### R2', '### R1'), 'record.duplicate'],
  ['unknown field', (s: string) => s.replace('**Failure:**', '**Accepts:**'), 'record.field.unknown'],
] as const) test(`rejects ${name} with a source diagnostic`, () => {
  const diagnostics = errors(transform(pair.spec));
  expect(diagnostics.map(d => d.code)).toContain(code);
  expect(diagnostics.every(d => d.line > 0 && d.column > 0)).toBe(true);
});
test('fenced and quoted records do not become contract records', () => {
  for (const fenced of ['```md\n### R3 - Example\n**Statement:** MUST work\n**Failure:** fails\n```', '> ### R3 - Example\n> **Statement:** MUST work']) {
    const p = parse(pair.spec + '\n' + fenced, 'spec.md');
    expect(p.diagnostics).toEqual([]);
    expect(JSON.stringify(p.data)).not.toContain('R3');
  }
});
test('templates remain invalid until filled in', () => {
  expect(errors(template('spec')).length).toBeGreaterThan(0);
  expect(parse(template('plan'), 'plan.md').diagnostics.length).toBeGreaterThan(0);
});
test('checks plan coverage, dangling references, matching steps and cycles', () => {
  for (const [plan, code] of [
    [pair.plan.replaceAll('- R2', '- R9'), 'plan.reference.missing'],
    [pair.plan.replaceAll('      - R2\n', ''), 'plan.coverage.missing'],
    [pair.plan.replace('### S2', '### S3'), 'plan.step.mismatch'],
    [pair.plan.replace('  - id: S1', '  - id: S1\n    after: [S2]'), 'plan.dependency.cycle'],
  ]) {
    const s = parse(pair.spec, 'spec.md'), p = parse(plan!, 'plan.md');
    expect(p.diagnostics).toEqual([]);
    expect(validatePair(s,p,'spec.md','plan.md').map(d => d.code)).toContain(code);
  }
});
test('supports no-change and defer without fabricating requirements', () => {
  for (const [outcome, body] of [
    ['no-change', { Decisions: [{ id: 'D1', title: 'Retain behavior', fields: { Choice: 'Retain current behavior.', Rationale: 'Existing behavior meets the desired outcome.', 'Reconsider when': 'A reproducible counterexample is found.' } }] }],
    ['defer', { 'Open questions': 'Obtain a production trace to establish whether the failure occurs.' }],
  ] as const) {
    const source = render({ kind: 'spec', title: 'Investigation', outcome }, { Problem: 'A suspected failure needs investigation.', Success: 'The suspected behavior is explained.', ...body });
    expect(errors(source)).toEqual([]);
  }
});
test('public CLI returns parsed data and distinct document and I/O exit codes', () => {
  const dir = mkdtempSync(join(tmpdir(), 'socrates-cli-'));
  const cli = join(import.meta.dir, '../src/cli.ts');
  const run = (...args: string[]) => Bun.spawnSync([process.execPath, cli, ...args], { cwd: dir });
  try {
    writeFileSync(join(dir, 'spec.md'), pair.spec); writeFileSync(join(dir, 'plan.md'), pair.plan);
    const valid = run('check','--spec','spec.md','--plan','plan.md','--format','json');
    expect(valid.exitCode).toBe(0);
    expect(JSON.parse(valid.stdout.toString()).documents.spec.sections.Requirements[0].id).toBe('R1');
    writeFileSync(join(dir, 'spec.md'), pair.spec.replace('MUST return', 'SHOULD return'));
    expect(run('check','--spec','spec.md','--format','json').exitCode).toBe(1);
    expect(run('check','--spec','absent.md','--format','json').exitCode).toBe(2);
    expect(run('schema').exitCode).toBe(0);
    expect(JSON.parse(run('example').stdout.toString())).toEqual(pair);
    expect(run('template','spec').stdout.toString()).toContain('TODO');
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('agent discovery works from outside a project and rejects unknown topics on stderr', () => {
  const cli = join(import.meta.dir, '../src/cli.ts');
  const run = (...args: string[]) => Bun.spawnSync([process.execPath, cli, ...args], { cwd: tmpdir() });
  const guide = run('skill');
  expect(guide.exitCode).toBe(0);
  expect(guide.stdout.toString()).toContain('socrates skill --topic validation');
  const topic = run('skill', '--topic', 'validation');
  expect(topic.exitCode).toBe(0);
  expect(topic.stdout.toString()).toContain('socrates check --spec');
  const unknown = run('skill', '--topic', '../README.md');
  expect(unknown.exitCode).toBe(2);
  expect(unknown.stdout.toString()).toBe('');
  expect(unknown.stderr.toString()).toContain('Allowed choices');
  expect(run('skill', '--help').stdout.toString()).toContain('--topic');
});
