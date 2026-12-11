#!/usr/bin/env bun
import { Command, CommanderError, InvalidArgumentError, Option } from 'commander';

const topics = new Map([
  ['authoring', '# Authoring\n\nUse `socrates template spec` or `socrates template plan` to print a starter. Replace placeholders. Put metadata and step relationships in YAML. Write requirements with a MUST statement and an observable failure in Markdown. Include a choice, rationale and reconsideration condition for each decision.\n\nUse `socrates example` to print a JSON object containing both worked documents.'],
  ['validation', '# Validation\n\nRun `socrates check --spec spec.md --plan plan.md --format json` on the selected scope. Omit --plan for a spec alone. Resolve requirement references, missing coverage, and dependency cycles using the diagnostics.\n\nExit 0 means structurally valid, 1 means document violations, and 2 means invocation or I/O failure. Hosts can read documents and diagnostics from stdout. Run `socrates schema` to inspect the document model.'],
]);
const guide = [
  '# Socrates',
  'Socrates reads explicit spec and plan files. Generated documents go to stdout. A structural pass still requires semantic review and separate execution authority.',
  '- `socrates skill --topic authoring` for templates, fields and examples.\n- `socrates skill --topic validation` for checks, diagnostics and exit codes.',
].join('\n\n');

const program = new Command('socrates')
  .description('Author and validate Socrates specification and plan documents.')
  .exitOverride()
  .configureOutput({ writeErr: () => {} });

const checkCommand = program.command('check')
  .description('Validate a specification and its optional plan.')
  .addOption(new Option('--spec <path>', 'specification path').makeOptionMandatory())
  .option('--plan <path>', 'implementation plan path')
  .addOption(new Option('--format <format>', 'result format').choices(['text', 'json']))
  .action(async options => {
    const { check } = await import('./check');
    check(options);
  });

// Repeated target flags could accidentally select a different document.
for (const option of checkCommand.options) {
  const parseValue = option.parseArg;
  option.argParser((value, previous) => {
    if (previous !== undefined) throw new InvalidArgumentError(`Supply ${option.long} once.`);
    return parseValue ? parseValue(value, previous) : value;
  });
}
program.command('schema').description('Print the document schema as JSON.').action(async () => {
  const { schema } = await import('./contract');
  console.log(JSON.stringify(schema(), null, 2));
});
program.command('example').description('Print a worked specification and plan as JSON.').action(async () => {
  const { example } = await import('./generate');
  console.log(JSON.stringify(example(), null, 2));
});
program.command('template').description('Print a Markdown starter document.')
  .argument('<kind>', 'spec or plan')
  .action(async kind => {
    if (kind !== 'spec' && kind !== 'plan') throw new Error('Choose template spec or plan.');
    const { template } = await import('./generate');
    process.stdout.write(template(kind));
  });
program.command('skill').description('Read the agent guide or a specific workflow.')
  .addOption(new Option('--topic <name>', 'workflow to read').choices([...topics.keys()]))
  .action(({ topic }) => console.log(topic ? topics.get(topic) : guide));

try {
  if (process.argv.length === 2) {
    program.outputHelp();
    process.exitCode = 2;
  } else await program.parseAsync();
} catch (error) {
  if (error instanceof CommanderError && error.exitCode === 0) process.exit(0);
  const message = error instanceof Error ? error.message : String(error);
  if (checkCommand.getOptionValue('format') === 'json') {
    console.log(JSON.stringify({ valid: false, documents: {}, diagnostics: [{ code: 'invocation.error', file: '', line: 1, column: 1, message }] }));
  } else console.error(message);
  process.exitCode = 2;
}
