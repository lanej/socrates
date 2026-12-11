import { z } from 'zod';

export const text = z.string().trim().min(1).refine(v => !/^(TODO|TBD|PLACEHOLDER)$/i.test(v), 'Replace the placeholder with accepted content');
export const fields = {
  Requirements: ['Statement', 'Failure'],
  Decisions: ['Choice', 'Rationale', 'Reconsider when'],
  Steps: ['Action', 'Verify'],
} as const;
export const sections = { spec: ['Problem', 'Success', 'Requirements', 'Decisions', 'Open questions'], plan: ['Steps'] } as const;
const record = (prefix: string, labels: readonly string[]) => z.strictObject({
  id: z.string().regex(new RegExp(`^${prefix}[1-9][0-9]*$`)), title: text,
  fields: z.strictObject(Object.fromEntries(labels.map(label => [label, text]))),
});
export const metadata = {
  spec: z.strictObject({ kind: z.literal('spec'), title: text,
    outcome: z.enum(['proceed', 'change-course', 'no-change', 'defer']),
    assumptions: z.array(z.strictObject({ id: z.string().regex(/^A[1-9][0-9]*$/), statement: text, invalidated_by: text })).min(1).optional(),
  }),
  plan: z.strictObject({ kind: z.literal('plan'), title: text, spec: text,
    steps: z.array(z.strictObject({ id: z.string().regex(/^S[1-9][0-9]*$/), requires: z.array(z.string().regex(/^R[1-9][0-9]*$/)).min(1), after: z.array(z.string().regex(/^S[1-9][0-9]*$/)).min(1).optional() })).min(1),
  }),
};
export const documentSchema = z.union([
  z.strictObject({ metadata: metadata.spec, sections: z.strictObject({
    Problem: text, Success: text,
    Requirements: z.array(record('R', fields.Requirements)).min(1).optional(),
    Decisions: z.array(record('D', fields.Decisions)).min(1).optional(),
    'Open questions': text.optional(),
  }) }),
  z.strictObject({ metadata: metadata.plan, sections: z.strictObject({ Steps: z.array(record('S', fields.Steps)).min(1) }) }),
]);
export type Document = z.infer<typeof documentSchema>;
export type RecordData = { id: string; title: string; fields: Record<string, string> };
export type Diagnostic = { code: string; file: string; line: number; column: number; record?: string; message: string };
export const schema = () => ({ metadata: Object.fromEntries(Object.entries(metadata).map(([k,v]) => [k,z.toJSONSchema(v)])), document: z.toJSONSchema(documentSchema), sections, fields });
