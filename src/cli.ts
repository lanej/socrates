#!/usr/bin/env bun
import { Command, CommanderError, InvalidArgumentError, Option } from 'commander';
import { spawnSync } from 'node:child_process';
import skill from '../SKILL.md' with { type: 'text' };
import authoring from '../references/specification.md' with { type: 'text' };
import validation from '../references/document-contract.md' with { type: 'text' };
import interrogation from '../references/interrogation.md' with { type: 'text' };
import research from '../references/research.md' with { type: 'text' };
import hosts from '../references/hosts.md' with { type: 'text' };

const topics = { authoring, validation, interrogation, research, hosts };
const program = new Command('socrates')
  .description('Problem-first discovery and specification quality on top of OpenSpec.')
  .exitOverride();

const checkCommand = program.command('check')
  .description('Delegate strict, read-only validation to the installed OpenSpec CLI.')
  .addOption(new Option('--change <id>', 'OpenSpec change ID').conflicts('spec'))
  .addOption(new Option('--spec <id>', 'OpenSpec capability ID').conflicts('change'))
  .option('--store <id>', 'OpenSpec store selection')
  .addOption(new Option('--format <format>', 'native output format').choices(['text', 'json']))
  .action(({ change, spec, store, format }) => {
    const id = change ?? spec;
    if (!id?.trim()) throw new Error('Select one OpenSpec change or capability with --change or --spec.');
    const args = ['validate', '--type', change ? 'change' : 'spec', '--strict', '--no-interactive'];
    if (format === 'json') args.push('--json');
    if (store) args.push('--store', store);
    args.push('--', id);
    // Keep native output and exit status intact. No second parser, schema or validation result.
    const result = spawnSync('openspec', args, { stdio: 'inherit' });
    if (result.error) {
      if ((result.error as NodeJS.ErrnoException).code === 'ENOENT') {
        throw new Error('OpenSpec is required on PATH (tested with @fission-ai/openspec@2.4.1).');
      }
      throw result.error;
    }
    if (result.status === null) throw new Error(`OpenSpec terminated without an exit status (${result.signal ?? 'unknown signal'}).`);
    process.exitCode = result.status;
  });

for (const option of checkCommand.options) {
  const parseValue = option.parseArg;
  option.argParser((value, previous) => {
    if (previous !== undefined) throw new InvalidArgumentError(`Supply ${option.long} once.`);
    return parseValue ? parseValue(value, previous) : value;
  });
}

program.command('skill').description('Read the offline inquiry guide or a specific topic.')
  .addOption(new Option('--topic <name>', 'topic to read').choices(Object.keys(topics)))
  .action(({ topic }) => { process.stdout.write(topic ? topics[topic as keyof typeof topics] : skill); });

try {
  if (process.argv.length === 2) {
    program.outputHelp();
    process.exitCode = 2;
  } else await program.parseAsync();
} catch (error) {
  if (error instanceof CommanderError) {
    process.exitCode = error.exitCode === 0 ? 0 : 2;
  } else {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 2;
  }
}
