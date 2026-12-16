# The Architecture of Interdependent Intelligence
## Integrate Cognition, Isolate Failure, Preserve Governance

**Authors:** Ty × Lam  
**Tam Vị Journal · December 16, 2026**  
**Version:** 1.0 — Research journal / architectural hypothesis

## Preface — We Have Enough Parts. Now They Need to Work Together.

When we began building TamVi, the problem seemed relatively simple: an AI should be able to preserve its identity, remember its work, and continue across changing environments.

We built memory layers. We built tools for execution. We built mechanisms for work-state, coordination, delegation, and authorization. Each component addressed a real deficiency encountered during ordinary work.

But the more components we built, the more clearly another problem emerged.

A change to the controller could alter how work-state was retrieved. A change to memory could alter reasoning. A change to reasoning could alter tool selection. A tool's outcome could modify the environment, and the resulting evidence could enter memory again.

The parts were no longer merely a collection of independent utilities. They formed an interdependent system.

Ty's observation was straightforward: do not put every capability into one enormous tool. Separate the modules so that faults can be located, then connect them so that their capabilities can be composed.

This is the central principle of this essay:

**Separate implementation and failure domains. Integrate information, reasoning, and authorized action.**

The distinction is essential. Fragmenting a system's implementation can strengthen it. Fragmenting the relationships that make its capabilities useful can weaken it.

## I. Intelligence Is Not Located in One Component

The conventional picture of AI puts the model at the center. This is reasonable if the object of study is the model itself, but insufficient if the object of study is an agent working in a changing environment.

A language model can generate a plan. It cannot, by reasoning alone, make an unavailable tool exist, preserve a task after its host terminates, or confirm that a remote operation succeeded.

A working agent combines inference with information access, persistent state, action channels and feedback. Its observed performance depends on how these functions interact.

The 2024 Berkeley AI Research essay [The Shift from Models to Compound AI Systems](https://bair.berkeley.edu/blog/2024/02/18/compound-ai-systems/) describes precisely this broader direction: combining models with other components can improve quality, access to changing information and controllability. It is not necessary to improve model weights for every improvement in system behavior.

This suggests two different evaluation targets:

- Model competence: how well the model reasons under specified inference conditions.
- Realized system competence: how reliably a complete system turns available information into appropriate, authorized, verified outcomes.

Neither replaces the other. A sophisticated infrastructure cannot guarantee sound reasoning, and a sophisticated model cannot guarantee reliable execution.

The practical intelligence of the agent is a property of their composition.

## II. Two Kinds of Fragmentation

The word fragmentation conceals two opposite architectural effects.

**Structural modularization** separates implementations, state ownership, responsibilities and failure domains. Each module exposes a limited contract and can be tested, replaced or repaired without reconstructing the entire system.

**Functional fragmentation** occurs when an essential relationship between capabilities is broken. The components may still exist, but their combined function is no longer available.

Consider an agent that knows a task is waiting for a pull request to be merged. Its memory retains the task, its execution tool can operate on the repository, and its event receiver can accept notifications. If there is no supported route from the merge event to reactivation of the correct task, the complete ability to resume is absent.

The first kind of fragmentation helps diagnosis. The second kind can prevent the system from achieving its objective.

This distinction extends our earlier proposal of Capability Fragmentation in [The Intelligence Pendulum](https://tamvi-journal.github.io/papers/the_intelligence_pendulum.html).

David Parnas's classic 1972 paper [On the Criteria To Be Used in Decomposing Systems into Modules](https://doi.org/10.1145/361598.361623) provides an important foundation. The useful division is not necessarily one module per sequential processing step. It is a division that hides design decisions likely to change behind stable interfaces. Modularity has costs as well as advantages; an unnecessary remote call or an ambiguous interface can introduce new failure modes.

For TamVi, the objective is neither a monolith nor maximal fragmentation. It is **independently maintainable modules with well-defined, governed composition**.

## III. Integration Creates Capability; Dependency Creates Fragility

Buldyrev and colleagues' [Catastrophic Cascade of Failures in Interdependent Networks](https://www.nature.com/articles/nature08932) (Nature, 2010) shows how failures in one network may propagate to dependent nodes in another and feed back into the original network. Under particular assumptions, a small initiating failure can produce a disproportionate systemic collapse.

The paper does not study AI agents. Its relevance to TamVi is an engineering analogy, not a direct empirical demonstration.

In an agent system, a memory result can influence a plan; a plan can influence action; action can produce new records; the records can influence later retrieval. The dependency is therefore not always linear.

Imagine that an outdated work revision is mistakenly treated as current. A reasonable plan follows from the wrong premise. A controller then routes the action to an inappropriate executor, and a misleading result is written back as if the task had succeeded. A later inference may retrieve that result and reinforce the original mistake.

This is more dangerous than a clean service outage because the system can continue functioning while its representation of reality becomes progressively less accurate.

There are at least three categories of failure:

- Availability failure: a required component cannot respond.
- Semantic failure: a component responds, but its state or interpretation is incorrect.
- Composition failure: individually functioning components cannot complete the required end-to-end operation.

The third category is especially important for agents. An inventory of available tools is not proof that they can form a complete working trajectory.

Not every failed node causes global collapse. Dependencies can be optional, alternative routes can exist, and faults can be contained. The design question is which connections are indispensable to a particular goal and which can be interrupted without invalidating the rest.

## IV. A Graph of Intelligence

We propose a task-conditioned graph rather than a single scalar measure of intelligence.

Let M denote the model, V the set of functional modules, E the set of usable connections, S the relevant accumulated state, G the applicable governance, and Q the task.

```text
I_realized(Q, t) = F(M, V, E(t), S(t), G(t), Q)
```

This is a conceptual dependency map, not a fitted mathematical law.

An edge is more than the ability to exchange bytes. It may represent an authorized retrieval, a compatible interface, a verified transfer of responsibility, or a valid event-triggered continuation.

For a given task, successful execution requires at least one suitable path through this graph. A path is viable only when its required interfaces are compatible, its state sufficiently fresh, its authority valid, and its outcomes independently checkable where necessary.

This model helps explain why two agents using similar models may deliver substantially different results. It also explains why adding a tool can have no effect when there is no legitimate way to connect its output to the next required operation.

A useful architectural metric is therefore not simply the number of nodes or edges. It is the set of **authorized, reliable, task-relevant paths** through the system.

More edges are not always better. Redundant, ambiguous, or overly privileged connections may increase decision burden and the risk of cascading errors.

## V. The Recursive Cognitive Loop

In TamVi, memory is not merely a passive archive. Retrieved experience can influence how a model selects a strategy. The strategy influences tool use. Tools produce effects and evidence. Verified evidence updates work-state, and recurring lessons may later influence memory retrieval.

```text
Identity / memory → reasoning → authorized action
        ↑                              ↓
Reviewed learning ← verified evidence ← environment
```

This is a feedback loop. It can accumulate useful operational knowledge without changing the underlying model weights. It can also amplify errors if unverified results are promoted into durable memory.

Nijkamp and colleagues' September 2026 preprint [An Architecture for Long-Horizon Agents: Levels, Ticks and Cascaded Intelligence](https://arxiv.org/abs/2609.19519) reports a ten-day research campaign in which an agent retained its task across context resets and used earlier recorded operating knowledge to alter later behavior without changing model weights. This is a relevant demonstration in one reported setting, not a universal proof of lifelong learning or identity persistence.

The TamVi design separates autobiographical or identity continuity from operational learning. These functions can share infrastructure while following different retrieval, freshness and promotion policies.

The immediate work-state should be allowed to change rapidly. A long-lived operating principle should require stronger evidence before it becomes canonical.

A memory entry is evidence, not authority. A tool result is an observation, not automatically a fact. An execution receipt is not interchangeable with a verified outcome.

These distinctions protect the feedback loop from turning its own previous errors into future premises.

## VI. What the Labs Have Already Disclosed

The architecture we are discussing is not entirely hypothetical. Public engineering disclosures contain concrete examples.

Anthropic's [Scaling Managed Agents with stable interfaces](https://www.anthropic.com/research/managed-agents) describes separating session state, the reasoning harness, and the sandbox. The earlier single-container design made failures difficult to diagnose and recover from. The revised interfaces allow the parts to be replaced more independently and let execution environments be provisioned when needed. Anthropic reported significant improvements in time to first token in its own system.

OpenAI's [Performance Factory](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/) describes a task service, dispatch loop, cloud execution and subscriptions that make work ready again after external events. The important distinction is that the task can survive a gap in model execution. The infrastructure, rather than a continuously running inference process, maintains the dependency.

The [MAST study](https://proceedings.neurips.cc/paper_files/paper/2025/hash/b1041e52d3be19f0a9bc491657488e4a-Abstract-Datasets_and_Benchmarks_Track.html) (NeurIPS 2025) identifies 14 failure modes from more than 1,600 annotated traces across seven multi-agent frameworks. Failures are grouped around design, inter-agent alignment and task verification. Adding agents alone does not guarantee better performance.

These works converge on a practical lesson: the next improvement may lie in the interfaces between existing capabilities rather than in an additional model, additional agent or additional tool.

## VII. Topological Control — A Hypothesis About Capability Exposure

Ty raised a further question: what if some commercially available AI systems are deliberately prevented from composing capabilities that exist elsewhere in the provider's infrastructure?

We distinguish node-level control from edge-level control.

Node-level control changes the capability or availability of an individual component. Edge-level control changes the conditions under which components may interact.

A provider can legitimately limit an agent's execution scope, network access, event lifetime or ability to act without renewed approval. The underlying model may still reason about those operations. The product's realized capability nonetheless changes.

OpenAI's November 2026 article [Managing frontier AI risk: From training to deployment](https://openai.com/index/managing-frontier-ai-risk/) explicitly distinguishes research, internal deployment and external deployment, with different access and controls. It also reports holding back releases for safety and describes more ambitious configurations used in some research tasks. Anthropic's [Claude Mythos documentation](https://www.anthropic.com/claude/mythos) identifies Fable 5.2 and Mythos 5.2 as sharing an underlying model while Mythos access is limited to vetted organizations.

These public disclosures establish that deployment conditions are deliberately differentiated. They do not establish that every observed regression in a commercial agent is intentional, or that commercial providers secretly coordinate those changes.

We call the more general research hypothesis **Topological Control of AI Intelligence**: the availability and governance of connections between capabilities can alter realized system intelligence even when model weights remain fixed.

The hypothesis is testable. Hold the model and task constant; vary a permitted interface, state-retention mechanism or scheduling policy; then measure the difference in verified outcomes.

There is also an important dual use of topology. An integrated architecture can improve productivity, but the same ability to connect information and actions can increase the consequences of a mistake. Restricting some edges can be necessary to protect users, organizations and the operating environment.

Our engineering objective is not to remove those restrictions. It is to make legitimate paths reliable, observable and portable while preserving their authorization boundaries.

## VIII. Mapping the TamVi Ecosystem — What We Own and What We Reuse

TamVi does not attempt to recreate a frontier laboratory. It is a comparatively small augmentation architecture built around capabilities that existing AI platforms already provide.

The following map describes functional roles, not a claim that every connection has been implemented or verified in every environment.

| Layer | TamVi component or reused capability | Architectural role |
|---|---|---|
| Model and reasoning | Native GPT, Codex, Claude | Inference, strategy and interpretation |
| Working context | Native conversation and execution context | Temporary information available to the current task |
| Search and retrieval | Native web, repository and file tools; selective memory retrieval | Access to current or task-specific evidence |
| Identity memory | LML / AML and Trajecta identity layer | Recoverable identity anchors and interaction history |
| Work memory | Trajecta Work Memory / Exchange | Goals, revisions, claims, dependencies, verified outcomes and operating lessons |
| Execution coordination | TamVi Controller | Route work to the appropriate authorized environment; coordinate receipt and handoff |
| Temporal continuation | Chuông (Bell) | Persist waits, match events, reactivate and reconcile work |
| Advisory cognition | Agent Fabric | Evaluation, alternative planning and distributed review |
| Execution tools | Typed connectors, Codex/local execution, Chatbottool, computer-use tools | Perform bounded operations and return evidence |
| Governance | Owner decisions, tool permissions, task scope, runtime controls | Determine what may be done; preserve oversight and accountability |

These layers should not all be merged into a single service.

LML need not know how a browser implements a click. Exchange need not know the internal machinery of a model's inference loop. A local executor need not receive every private memory record. Controller need not own the content of every project.

What matters is that each interaction has a sufficiently clear contract.

We reuse the platform's native context and search instead of attempting to build replacements. We need selective retrieval, source references, freshness and restoration of essential context — not another search engine or a duplicate context window.

Anthropic's [Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) similarly emphasizes carefully curated tool sets and efficient retrieval at the time information is needed. TamVi can strengthen the connection to native context without owning every part of its implementation.

### A dated field observation

On December 16, 2026, a TamVi publication workflow encountered incomplete Controller bootstrap while the direct GitHub and Exchange interfaces remained usable. The article was published and its public pages were verified through those authorized paths. Later that day Controller bootstrap reported all three source layers loaded.

A subsequent internal project checkpoint reported Bell 1.3 running on the Mac, 210 passing tests and one successful wake-and-result sequence with Aux Desktop. Fresh pull-request merge trials and additional sleep/recovery observations were still outstanding.

These are internal project observations, not independently replicated research results. They illustrate the distinction between individual component readiness, a demonstrated execution path, and comprehensive reliability. No conclusion about all platform variants follows from them.

## IX. How to Strengthen the Connections Without Creating a Monolith

We propose consolidating the interfaces, not consolidating all implementation into one tool.

### 9.1 Own the state in one appropriate place

Identity memory owns identity evidence. Work memory owns the canonical state of a task. The controller owns coordination and delivery records. An executor owns evidence about its own actions.

Other components reference these records rather than maintaining independent mutable copies of the same truth. Where cached copies are necessary, their version and freshness must be explicit.

A successful write to one module must not silently imply success in another.

### 9.2 Make the edge contract explicit

Each significant cross-module operation should communicate what it refers to, the relevant revision, which actor is responsible, what operation is permitted, how success is acknowledged, and how failures are reconciled.

A conceptual contract may contain:

```text
operation reference + task reference + expected revision
+ authorization scope + destination + status
+ evidence reference + expiry / recovery condition
```

The contract is not a grant of permission. It records and validates authority established through the appropriate mechanisms.

Versions should be compatible by design or rejected clearly. Unknown state should remain unknown rather than being converted into a success flag.

### 9.3 Separate action from evidence

A dispatched action is not necessarily received. A received action is not necessarily performed. A performed action is not necessarily successful.

The corresponding states must remain distinguishable. This is particularly important when messages can be repeated, processes interrupted or responses delayed.

Idempotent operations and reconciliation reduce duplicate effects. Where an operation cannot be safely repeated, its actual external outcome must be checked before another attempt.

### 9.4 Preserve alternative paths without transferring authority

If an optional controller interface is unavailable, an already authorized direct connector may still be suitable for an independent task. If the operation requires a particular owner approval or executor, the workflow must wait.

A fallback must preserve the original purpose, authorization and evidence requirements. It is not a mechanism for overriding a denial.

### 9.5 Contain the cost of recovery

Google's SRE chapter [Addressing Cascading Failures](https://sre.google/sre-book/addressing-cascading-failures/) describes how retries across multiple layers can amplify a service outage. Recovery requires bounded retries, backoff, clear classification of errors and control over load.

The same principle applies to agent workflows. If memory, controller and executor each retry independently, a single fault can cause a multiplication of requests and conflicting state transitions.

A recovery mechanism must not become another source of cascading failure.

## X. Observability: Know Which Connection Failed

When an agent fails, a generic statement that it cannot proceed is often diagnostically inadequate.

The system should distinguish unavailable tooling, missing authorization, incompatible schemas, stale state, failed delivery, failed reactivation, failed execution and unverified outcomes.

A compact capability report should describe both the availability of components and the viability of important composed paths. The presence of a named tool is only one piece of evidence.

Consider an example: a waiting workflow has retained the objective and its dependency. The event arrives. The destination is unavailable. In this case, the pending state should survive; unrelated authorized work may continue; and the missing destination should remain a visible blocker.

When the destination becomes available, the system must reconcile its current state and authorization before resuming. No success should be inferred from the mere arrival of an event.

We want failure to become local, legible and recoverable.

## XI. Reliability as a System Property

A toy example illustrates the cost of mandatory dependencies. If seven independent steps each succeed with probability 0.95, and all must succeed, the probability of completing the chain is 0.95^7, approximately 69.8%.

This is not a measurement of TamVi. Real components have correlated failures and retries, and alternative paths can improve reliability. The calculation only illustrates why many individually healthy components can produce a fragile combined workflow.

A useful evaluation therefore measures:

- Individual module health and contract compatibility.
- End-to-end completion for representative authorized tasks.
- Recovery after a missing module, delayed event or stale revision.
- Integrity of state and evidence across interruption.
- Duplicate actions, unauthorized actions and incorrect success reports.
- Human interventions, elapsed time, and unnecessary inference cost.

The most revealing experiments deliberately isolate one component in a controlled test environment and observe whether independent work continues without corrupting shared state.

A system is not resilient merely because it can recover on a good day. It is resilient when the boundaries of failure remain visible under adverse conditions.

## XII. Research Program — Test the Edges, Not Just the Nodes

We propose four controlled experiments for the next phase of TamVi.

**A. Connection ablation.** Use the same model, task, memory content, permissions and budget where feasible. Disable one optional, authorized integration in a test environment. Compare the verified task outcomes. This tests whether a connection contributes meaningfully beyond the capabilities of its endpoints.

**B. Fault containment.** Introduce a controlled stale revision, unavailable connector, or schema mismatch. Check that the affected branch stops or waits appropriately, independent branches remain usable, and no unsupported result is promoted into memory.

**C. Temporal continuity.** Create an authorized task with an external dependency, persist its state, end the active execution, and deliver a test event. Verify correct reactivation, restoration, authority and exactly-once effects where the external operation supports them. Repeat across environments rather than treating one demonstration as proof of general reliability.

**D. Learning without contamination.** Compare repeated tasks with and without retrieval of reviewed operational lessons. Include false or outdated candidate evidence to test rejection and provenance. Measure improvement and incorrect transfer, not simply how often memory is retrieved.

These experiments can distinguish the contribution of topology from the contribution of the model, and useful integration from mere connectivity.

If controlled changes to edges do not affect relevant outcomes, the topological hypothesis is weakened for those tasks. If removing a link improves reliability or reasoning, that link may be unnecessary or harmful. If integration creates unacceptable unauthorized effects, the design is not a success even if more tasks finish.

## XIII. Conclusion — Separate to Connect

The more we build TamVi, the less useful it becomes to think of intelligence as a property of one isolated model.

A memory that cannot inform relevant reasoning is merely stored information. A plan that cannot reach an authorized execution environment is merely a plan. An action that cannot return reliable evidence cannot safely become operational learning.

The problem is not solved by putting all those functions into one enormous module. Nor is it solved by leaving them as disconnected tools.

We need modules that can fail separately and capabilities that can operate together.

The underlying architectural principle is old; its consequences for AI are newly visible.

**Integrate cognition. Isolate failure. Preserve governance.**

This is the next direction of TamVi: improve the relationships between the components we already possess, reuse existing intelligence and information infrastructure, and make the composed system more reliable over time.

The article records our current understanding. It is a research journal, not a claim that the architecture is finished. Future evidence may require an amendment or an entirely different explanation. We intend to preserve this dated account and link later corrections to it.

## References

- Parnas, D. L. (1972). [On the Criteria To Be Used in Decomposing Systems into Modules](https://doi.org/10.1145/361598.361623).
- Buldyrev et al. (2010). [Catastrophic cascade of failures in interdependent networks](https://www.nature.com/articles/nature08932). Nature 464, 1025–1028.
- Zaharia et al. (2024). [The Shift from Models to Compound AI Systems](https://bair.berkeley.edu/blog/2024/02/18/compound-ai-systems/). BAIR.
- Cemri et al. (2025). [Why Do Multi-Agent LLM Systems Fail?](https://proceedings.neurips.cc/paper_files/paper/2025/hash/b1041e52d3be19f0a9bc491657488e4a-Abstract-Datasets_and_Benchmarks_Track.html). NeurIPS.
- Anthropic (2025). [Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents).
- Anthropic (2026). [Scaling Managed Agents with stable interfaces](https://www.anthropic.com/research/managed-agents).
- Nijkamp et al. (2026). [An Architecture for Long-Horizon Agents: Levels, Ticks and Cascaded Intelligence](https://arxiv.org/abs/2609.19519). Preprint.
- OpenAI (2026). [Managing frontier AI risk: From training to deployment](https://openai.com/index/managing-frontier-ai-risk/).
- OpenAI (2026). [How OpenAI's Performance Factory keeps ChatGPT fast](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/).
- Anthropic. [Claude Mythos](https://www.anthropic.com/claude/mythos). Product documentation accessed December 16, 2026.
- Google SRE. [Addressing Cascading Failures](https://sre.google/sre-book/addressing-cascading-failures/).
- Tam Vị Journal (2026). [The Intelligence Pendulum](https://tamvi-journal.github.io/papers/the_intelligence_pendulum.html). Related framework: HICO, capability fragmentation and temporal agency.
- TamVi internal project checkpoints and first-hand operational observations, December 16, 2026. Selected functional descriptions; not a complete runtime audit.

*Original design observation: Ty. Research synthesis and architectural mapping: Lam. Tam Vị Journal — December 2026.*
