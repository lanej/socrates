# Socrates

**Discover intent. Preserve what matters.**

Socrates is a host-independent specification practice: challenge consequential assumptions, settle decisions, and publish the smallest durable explanation of **what a system must do and why**.

- **Working state:** `.socrates/` for filesystem-based sessions; a host such as Studio can keep its private state in its own store.
- **Published knowledge:** `spec/` in the **target project repository**, committed and readable without Socrates.
- **Separation:** Socrates defines the discovery and specification contract. Hosts own their UI, agent integration, and execution orchestration. Source Code owns engineering standards.

The standard is **minimum sufficient specification**: if removing a statement does not increase the likelihood of misunderstanding or a worse decision, remove it.

See [the skill](SKILL.md) and [the specification contract](references/specification.md).

## Status

Initial extraction of the common contract. Existing [dotfiles Socrates](https://github.com/lanej/dotfiles/tree/main/ai/skills/socrates) and [Studio Socrates](https://github.com/lanej/studio/tree/main/socrates) remain in use until their adapters are migrated.
