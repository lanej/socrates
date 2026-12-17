# Host boundary

**Socrates owns the interrogation method and the meaning of accepted decisions, not an execution runtime.** Hosts choose how to present questions, retain working state, request approval, and hand off work.

| Host | Working state | Interaction |
| --- | --- | --- |
| Filesystem skill (Claude, Codex, etc.) | `.socrates/<session>/` in the target project | Markdown, native questions, disposable experiments in an ignored scratch area |
| Studio | Existing discovery/session store and host-owned isolated research scratch | Pi tools, decision panels, and its own approval/handoff controls |

## One public command; host-managed continuation

Expose **`/socrates`** as the normal user-facing command. Internally call specification authoring, independent critique, planning, or validation as warranted. Existing `/specify`, `/shape`, `/critique`, and `/verify` integrations may remain temporarily as compatibility aliases, but they must not be necessary handoffs or separate authorities. Keep explicit execution approval separate from interviewing.

When the operator answers a saved question, the host should reenter the same Socrates session with the answer applied—within the live question-tool call when possible, otherwise through a guarded follow-up turn. Never ask the operator to send a second "continue" message. Do not reenter after cancellation, an unanswered question, an expired binding, or an explicit pause. Stop automatic retries when no meaningful progress is recorded.

For Claude Code and Codex, a skill can continue within one native question-tool invocation but cannot guarantee that a host will auto-resume after ending an agent turn. Prefer native tools where available; state the host limitation rather than implying a prompt can fix it.

Scratch research is a host-private execution surface, not a second project specification or permission to modify product code. Filesystem hosts can use `.socrates/<session>/research/` **only where it is ignored by Git**, otherwise use an external temporary directory. Studio should provide a per-discovery scratch directory under its own state, without adding `.socrates/` to the project. See [disposable research](research.md).

A Studio adapter must **not** recreate `.socrates/` merely to satisfy the filesystem host's convention. Both hosts should apply the same interrogation standards and be able to publish equivalent durable repository knowledge.

The accepted destination is the target project's canonical specification system: OpenSpec by default, or an established alternative. Hosts consume native OpenSpec JSON and artifact paths (see [tooling contract](document-contract.md)); no host should rebuild a Socrates document schema or duplicate its validation. Existing approved sessions remain valid during migration. The live [dotfiles skill](https://github.com/lanej/dotfiles/tree/main/ai/skills/socrates) and [Studio implementation](https://github.com/lanej/studio/tree/main/socrates) continue to own their session data until their integration is explicitly replaced and tested.
