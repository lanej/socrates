#!/usr/bin/env bun
import { readFileSync, realpathSync } from 'node:fs';
import { dirname, isAbsolute, resolve } from 'node:path';
import { parse, validatePair } from './documents';
import { schema } from './contract';
import { example, template } from './generate';

const args = process.argv.slice(2);
const command = args.shift();
const json = args.includes('json');
try {
  if (command === 'schema' && args.length === 0) console.log(JSON.stringify(schema(), null, 2));
  else if (command === 'example' && args.length === 0) console.log(JSON.stringify(example(), null, 2));
  else if (command === 'template' && args.length === 1 && ['spec', 'plan'].includes(args[0]!)) console.log(template(args[0] as 'spec' | 'plan'));
  else if (command === 'check') {
    const options: Record<string, string> = {};
    while (args.length) {
      const key = args.shift()!, value = args.shift();
      if (!['--spec', '--plan', '--format'].includes(key) || !value || value.startsWith('--') || key in options) throw new Error('Use check --spec PATH [--plan PATH] [--format json|text]');
      options[key] = value;
    }
    if (!options['--spec'] || (options['--format'] && !['json', 'text'].includes(options['--format']))) throw new Error('Provide --spec and a supported format');
    const specFile = resolve(options['--spec']);
    const spec = parse(readFileSync(specFile, 'utf8'), specFile);
    const diagnostics = [...spec.diagnostics];
    if (spec.data && spec.data.metadata.kind !== 'spec') diagnostics.push({ code: 'document.kind', file: specFile, line: 1, column: 1, message: '--spec must identify a specification' });
    let plan;
    if (options['--plan']) {
      const planFile = resolve(options['--plan']);
      plan = parse(readFileSync(planFile, 'utf8'), planFile);
      diagnostics.push(...plan.diagnostics, ...validatePair(spec, plan, specFile, planFile));
      if (plan.data?.metadata.kind === 'plan') {
        const target = plan.data.metadata.spec;
        let matches = false;
        try { matches = !isAbsolute(target) && realpathSync(resolve(dirname(planFile), target)) === realpathSync(specFile); } catch { /* Report a document reference failure below. */ }
        if (!matches) diagnostics.push({ code: 'plan.spec.mismatch', file: planFile, line: 1, column: 1, message: 'Use a relative path to the explicitly selected spec' });
      }
    }
    const result = { valid: diagnostics.length === 0, documents: { spec: spec.data ?? null, ...(plan ? { plan: plan.data ?? null } : {}) }, diagnostics };
    if (options['--format'] === 'json') console.log(JSON.stringify(result, null, 2));
    else if (diagnostics.length) for (const d of diagnostics) console.error(`${d.file}:${d.line}:${d.column} ${d.code}: ${d.message}`);
    else console.log('Valid document structure (semantic review and execution authorization remain separate).');
    process.exitCode = result.valid ? 0 : 1;
  } else throw new Error('Use check, template spec|plan, example, or schema');
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  if (json) console.log(JSON.stringify({ valid: false, documents: {}, diagnostics: [{ code: 'invocation.error', file: '', line: 1, column: 1, message }] }));
  else console.error(message);
  process.exitCode = 2;
}
