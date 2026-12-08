# Host boundary

**Socrates owns the interrogation method and the meaning of accepted decisions, not an execution runtime.** Hosts choose how to present questions, retain working state, request approval, and hand off work.

| Host | Working state | Interaction |
| --- | --- | --- |
| Filesystem skill (Claude, Codex, etc.) | `.socrates/<session>/` in the target project | Markdown and the host's native question mechanism |
| Studio | Existing discovery/session store | Pi tools, decision panels, and its own approval/handoff controls |

A Studio adapter must **not** recreate `.socrates/` merely to satisfy the filesystem host's convention. Both hosts should apply the same interrogation standards and be able to publish equivalent durable repository knowledge.

The accepted destination is the target project's canonical spec location, not a second Socrates-owned working directory. Existing approved sessions remain valid during migration. The live [dotfiles skill](https://github.com/lanej/dotfiles/tree/main/ai/skills/socrates) and [Studio implementation](https://github.com/lanej/studio/tree/main/socrates) continue to own their session data until their integration is explicitly replaced and tested.
