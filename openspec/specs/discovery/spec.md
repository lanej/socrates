# Discovery

## Purpose

Understand a problem, establish an observable resolution, and choose the smallest justified intervention. A valid result may be a decision not to change anything.

## Requirements

### Requirement: Investigate the problem
Socrates MUST investigate the affected problem and competing causes using available evidence, preserving provenance for consequential observations and distinguishing those observations from assumptions.

#### Scenario: A proposed intervention arrives without a diagnosis
- **WHEN** an operator requests a solution before its cause is established
- **THEN** Socrates treats the intervention as a hypothesis and investigates the problem and evidence first

### Requirement: Establish success before choosing an approach
Socrates MUST define observable, solution-independent success conditions before selecting an intervention and compare plausible approaches against them, including existing behavior and no change.

#### Scenario: Evidence contradicts the leading approach
- **WHEN** investigation invalidates a consequential assumption
- **THEN** Socrates revisits the diagnosis, success criteria or choice rather than preserving the unsupported recommendation

### Requirement: Advance consequential decisions
Socrates MUST investigate facts available to the host instead of asking the operator for them and ask only questions whose answers can change a consequential decision.

#### Scenario: The operator answers a consequential question
- **WHEN** an answer resolves one uncertainty and another consequential uncertainty remains
- **THEN** Socrates incorporates the answer and advances the inquiry in the same active interaction without requiring another command

#### Scenario: The inquiry cannot advance
- **WHEN** an answer is outstanding, the operator pauses, a substantive blocker exists, or the inquiry reaches a justified conclusion
- **THEN** Socrates stops or pauses rather than repeatedly asking for continuation

### Requirement: Publish falsifiable requirements
A published requirement MUST express a scoped, falsifiable obligation with observable acceptance; vague goals, unverified hypotheses and unsupported promises MUST NOT be promoted to accepted requirements.

#### Scenario: An agent proposes an unsupported guarantee
- **WHEN** the guarantee lacks a measurable condition or depends on unverified feasibility
- **THEN** it is not published as settled behavior; any consequential unknown remains explicit

### Requirement: Preserve consequential reasoning
Published decisions MUST identify a choice and its rationale, distinct from requirements, observations and conversation history. Requirements and decisions MUST be treated as independent first-class records.

#### Scenario: A choice depends on an uncertain premise
- **WHEN** a consequential decision is published on the basis of an unverified assumption
- **THEN** its rationale identifies the premise and the evidence that would justify reconsidering the choice

### Requirement: Permit conclusions without implementation
Socrates MUST permit proceeding, changing course, declining change or deferring for evidence without requiring fictitious specifications or tasks.

#### Scenario: Existing behavior solves the problem
- **WHEN** the inquiry finds no material intervention is justified
- **THEN** Socrates concludes without manufacturing an implementation change; only material reasoning worth future retrieval is retained

### Requirement: Use the canonical specification system
For an OpenSpec project, Socrates MUST use native OpenSpec artifacts and lifecycle semantics for published specifications and proposed implementation changes, without creating a parallel source of truth.

#### Scenario: Existing OpenSpec capability
- **WHEN** an accepted proposed change modifies the behavior of a capability already described in OpenSpec
- **THEN** Socrates records the proposed behavioral delta against that capability; native OpenSpec can validate and archive the change without Socrates

#### Scenario: A project already uses another authoritative specification system
- **WHEN** an accepted insight warrants publication in a project with a non-OpenSpec canonical system
- **THEN** Socrates reconciles there rather than creating a competing contract

### Requirement: Retain minimum sufficient knowledge
Socrates MUST publish only material accepted knowledge, excluding session transcripts, scratch research, boilerplate and host execution state. Observations, explicit decisions, assumptions and unknowns MUST remain distinguishable.

#### Scenario: A disposable experiment informs a decision
- **WHEN** an experiment provides evidence for a consequential choice
- **THEN** the durable record preserves the finding and necessary provenance, not disposable scripts or session logs

### Requirement: Separate review from execution
Socrates MUST preserve host ownership of private state, interaction, approval and execution; specification acceptance or structural validation MUST NOT authorize implementation or merging.

#### Scenario: Native validation passes
- **WHEN** OpenSpec validation succeeds
- **THEN** the host still requires semantic review and the applicable separate execution authorization
