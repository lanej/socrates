# Disposable research

Research is an **executable, writable part of interrogation**. It is not implementation and does not require a specification, plan, or task breakdown first.

When a material hypothesis needs evidence, Socrates may write and run throwaway scripts, minimal reproductions, parsers, generators, synthetic fixtures, benchmarks, simulated integrations, or alternative prototypes. It can revisit research after later answers change the problem or success criteria.

**Build the smallest useful feedback loop.** For experimentally testable claims, name a specific observation that would disprove the hypothesis and choose a fast, deterministic command or fixture that could actually produce it. Run the probe and record the result, not merely that a script exists. For suspected bugs, prefer a reproduction that goes red on the exact failure; avoid broad green test suites as substitutes for evidence. If no credible experiment is possible, label the uncertainty instead of manufacturing a pass.

## Independent fresh-context research

When the host supports a managed research agent, delegate **one self-contained factual question** to an isolated child instead of copying the full interrogation into another context. Give it the exact committed source revision, the hypothesis to test, and the evidence that would distinguish alternatives.

A research delegate reads and reports; it does **not** decide scope or approve implementation for the operator. Require concise findings with precise file/line evidence, counterevidence, and limitations. Return the report and source identity to the active Socrates session, preserving the child session locator for audit, but not injecting its transcript into the parent. Verify consequential citations before marking findings observed.

In Indie, the existing `studio_delegate` Explorer supports `purpose: "research"` during a selected Socrates discovery. Its isolated child has only committed-snapshot read tools; experiments requiring writable Bun scripts remain in the separate private research workspace. Do not pretend a committed-snapshot reader can inspect uncommitted changes, run experiments, or access external private records.

Parallelize independent factual questions only when the host supports bounded, isolated child sessions. Keep operator decisions in the parent interview, with **one unanswered operator question at a time**. A tool or host that cannot delegate should investigate directly rather than invent a separate runner.

## Work in scratch

- **Filesystem hosts:** use `.socrates/<session>/research/` only if it is ignored by Git; otherwise use a private temporary workspace outside the checkout.
- **Studio:** use its host-owned per-discovery scratch workspace. Do not force Studio to create `.socrates/`.
- Keep test modifications in disposable copies or worktrees, not in the tracked working tree. Keep experiment outputs out of commits and PR diffs by default.
- Honor the host's actual tool/write restrictions. A scratch rule is not permission to bypass a sandbox, mutate production data, use credentials, or create external side effects.
- Bound experiments to the question being tested and stop when enough evidence exists to decide. Prefer synthetic or redacted samples and avoid retaining secrets.

## Keep findings; discard probes

Record the **question, observed result, source or reproducible method, and consequential limitations** in the session's working evidence. Do not confuse a synthetic result with observed production behavior.

Only promote an accepted fact, requirement, assumption, or decision that future maintainers need into the repository's canonical specification. Raw scripts, fixtures and logs are disposable; delete them when no longer useful. If a probe is worth keeping as a regression test or tool, promote it **deliberately** as a reviewed implementation change, never merely because it was produced during research.

Example of a filesystem-host session (illustrative paths, not mandatory files):

```text
.socrates/<session>/research/
  probe.ts                 # disposable Bun experiment
  sample.json              # synthetic fixture
  output.txt               # throwaway measurements
```

A result might be: "In the synthetic replay, changing score without changing category emitted no actionable event. This does not establish actual subscriber behavior." That finding can inform the next question; none of the three files needs committing.
