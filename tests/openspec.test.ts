import { afterEach, beforeEach, describe, expect, test } from 'bun:test';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const repo = resolve(import.meta.dir, '..');
const fixture = join(repo, 'examples/parcel-risk');
const cli = join(repo, 'src/cli.ts');
const openspec = join(repo, 'node_modules/.bin/openspec');
const change = 'add-risk-webhooks';
const capability = 'parcel-risk';
let scratch: string;
let project: string;
let env: NodeJS.ProcessEnv;

function native(...args: string[]) {
  return spawnSync(openspec, args, { cwd: project, env, encoding: 'utf8' });
}

function socrates(...args: string[]) {
  return spawnSync(process.execPath, [cli, ...args], { cwd: project, env, encoding: 'utf8' });
}

function success(result: ReturnType<typeof native>): any {
  if (result.error || result.status !== 0) {
    throw new Error(`CLI failed: ${result.error ?? result.status}\n${result.stdout}\n${result.stderr}`);
  }
  return JSON.parse(result.stdout);
}

function delta() {
  return join(project, 'openspec/changes', change, 'specs', capability, 'spec.md');
}

function baseline() {
  return join(project, 'openspec/specs', capability, 'spec.md');
}

function changeFile(path: string) {
  return join(project, 'openspec/changes', change, path);
}

beforeEach(() => {
  scratch = mkdtempSync(join(tmpdir(), 'socrates-openspec-'));
  project = join(scratch, 'project');
  cpSync(fixture, project, { recursive: true });
  const config = join(scratch, 'config');
  mkdirSync(config);
  env = {
    ...process.env,
    XDG_CONFIG_HOME: config,
    OPENSPEC_TELEMETRY: '0',
    PATH: `${join(repo, 'node_modules/.bin')}:${process.env.PATH ?? ''}`,
  };
});

afterEach(() => rmSync(scratch, { recursive: true, force: true }));

describe('vanilla OpenSpec interoperability', () => {
  test('pinned native CLI accepts the unmodified fixture and Socrates delegates without mutations', () => {
    expect(native('--version').stdout.trim()).toBe('2.4.1');
    const paths = [baseline(), delta(), changeFile('proposal.md'), changeFile('design.md'), changeFile('tasks.md'), changeFile('.openspec.yaml')];
    const before = paths.map(path => readFileSync(path, 'utf8'));
    const direct = success(native('validate', '--all', '--strict', '--json', '--no-interactive'));
    expect(direct.summary.totals).toEqual({ items: 2, passed: 2, failed: 0 });
    const result = success(socrates('check', '--change', change, '--format', 'json'));
    expect(result.items[0]).toMatchObject({ id: change, type: 'change', valid: true, issues: [] });
    expect(success(socrates('check', '--spec', capability, '--format', 'json')).items[0])
      .toMatchObject({ id: capability, type: 'spec', valid: true, issues: [] });
    expect(paths.map(path => readFileSync(path, 'utf8'))).toEqual(before);
    expect(existsSync(join(project, '.socrates'))).toBe(false);
  });

  test('native validation diagnoses an invalid delta and Socrates preserves its result', () => {
    writeFileSync(delta(), '# Invalid delta\n\n## ADDED Requirements\n\n### Requirement: Broken\nThe notifier MUST emit events.\n');
    const direct = native('validate', change, '--type', 'change', '--strict', '--json', '--no-interactive');
    const wrapped = socrates('check', '--change', change, '--format', 'json');
    expect(direct.status).toBe(1);
    expect(wrapped.status).toBe(direct.status);
    const report = JSON.parse(wrapped.stdout);
    expect(report.items[0].valid).toBe(false);
    expect(report.items[0].issues.length).toBeGreaterThan(0);
    expect(report.items[0].issues).toEqual(JSON.parse(direct.stdout).items[0].issues);
  });

  test('native task progress and archive preserve current behavior and decisions without Socrates', () => {
    const original = readFileSync(baseline(), 'utf8');
    const design = readFileSync(changeFile('design.md'), 'utf8');
    const tasks = changeFile('tasks.md');
    const initial = success(native('instructions', 'apply', '--change', change, '--json'));
    expect(initial.progress).toEqual({ total: 3, complete: 0, remaining: 3 });
    // Simulate a completed implementation only in the temporary fixture.
    writeFileSync(tasks, readFileSync(tasks, 'utf8').replace('- [ ]', '- [x]'));
    expect(success(native('instructions', 'apply', '--change', change, '--json')).progress)
      .toEqual({ total: 3, complete: 1, remaining: 2 });
    writeFileSync(tasks, readFileSync(tasks, 'utf8').replaceAll('- [ ]', '- [x]'));
    expect(success(native('instructions', 'apply', '--change', change, '--json')).progress)
      .toEqual({ total: 3, complete: 3, remaining: 0 });
    expect(readFileSync(baseline(), 'utf8')).toBe(original);
    const archived = success(native('archive', change, '--yes', '--json'));
    expect(archived.archive.specsUpdated).toBe(true);
    expect(existsSync(join(project, 'openspec/changes', change))).toBe(false);
    const archiveRoot = join(project, 'openspec/changes/archive');
    const archiveName = readdirSync(archiveRoot).find(name => name.endsWith(`-${change}`));
    expect(archiveName).toBeDefined();
    expect(readFileSync(join(archiveRoot, archiveName!, 'design.md'), 'utf8')).toBe(design);
    const updated = readFileSync(baseline(), 'utf8');
    expect(updated).toContain('### Requirement: Expose current classification');
    expect(updated).toContain('### Requirement: Report category transitions');
    expect(updated).toContain('### Requirement: Suppress score-only notifications');
    expect(success(native('validate', '--specs', '--strict', '--json', '--no-interactive')).summary.totals)
      .toEqual({ items: 1, passed: 1, failed: 0 });
    expect(success(native('list', '--json')).changes).toEqual([]);
  });

  test('a native no-spec change can be validated without manufactured requirements', () => {
    const id = 'refactor-classifier';
    const root = join(project, 'openspec/changes', id);
    mkdirSync(root);
    writeFileSync(join(root, '.openspec.yaml'), 'schema: spec-driven\ncreated: 2026-12-17\nskip_specs: true\n');
    writeFileSync(join(root, 'proposal.md'), '# Proposal\n\n## Why\n\nReduce duplication without changing subscriber-visible behavior.\n\n## What Changes\n\nConsolidate an internal helper.\n\n## Capabilities\n\n### New Capabilities\n\n### Modified Capabilities\n\n## Impact\n\nInternal implementation only.\n');
    writeFileSync(join(root, 'tasks.md'), '# Tasks\n\n## 1. Refactor\n\n- [ ] 1.1 Consolidate the helper and run existing classification tests.\n');
    expect(success(socrates('check', '--change', id, '--format', 'json')).items[0].valid).toBe(true);
    expect(existsSync(join(root, 'specs'))).toBe(false);
  });
});

describe('thin Socrates CLI', () => {
  test('rejects absent, conflicting or repeated selection', () => {
    expect(socrates('check').status).toBe(2);
    expect(socrates('check', '--spec', capability, '--change', change).status).toBe(2);
    expect(socrates('check', '--spec', capability, '--spec', capability).status).toBe(2);
  });

  test('skill and all topics are offline; check reports a missing OpenSpec dependency', () => {
    env.PATH = join(scratch, 'empty-path');
    const files = {
      authoring: 'references/specification.md',
      validation: 'references/document-contract.md',
      interrogation: 'references/interrogation.md',
      research: 'references/research.md',
      hosts: 'references/hosts.md',
    };
    const result = socrates('skill');
    expect(result.status).toBe(0);
    expect(result.stdout).toBe(readFileSync(join(repo, 'SKILL.md'), 'utf8'));
    for (const [topic, path] of Object.entries(files)) {
      const result = socrates('skill', '--topic', topic);
      expect(result.status).toBe(0);
      expect(result.stdout).toBe(readFileSync(join(repo, path), 'utf8'));
    }
    const missing = socrates('check', '--spec', capability);
    expect(missing.status).toBe(2);
    expect(missing.stderr).toContain('OpenSpec is required on PATH');
  });
});
