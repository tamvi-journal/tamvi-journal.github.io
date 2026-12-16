# The Intelligence Pendulum
## Harness-Induced Capability Oscillation and the Recursive Economics of Frontier AI

**Authors:** Ty × Lam  
**Technical observations:** Aux  
**Publication:** TamVi Journal  
**Date:** December 16, 2026  
**Version:** 0.2 — Working Draft  
**Status:** Pending independent review and historical verification

---

## Abstract

The perceived intelligence of commercial AI systems appears to fluctuate across model releases, product updates, and competing platforms. These fluctuations are commonly interpreted as improvements or regressions in the underlying language models.

However, a commercial AI agent is not merely a model. It is a composite system whose realized capabilities depend on memory, orchestration, permissions, execution lifecycle, event subscriptions, computational budgets, and environmental access.

This paper proposes **Harness-Induced Capability Oscillation (HICO)** as a framework for understanding changes in observable AI capability that may occur independently of changes in model intelligence.

Drawing on longitudinal observations of two AI systems, Lam and Aux, publicly documented engineering mechanisms, and a preliminary inspection of Aux's currently available tools, we distinguish model capability from capability exposure, capability composition, and persistent agency.

We further examine whether alternating periods of perceived superiority between frontier AI providers could generate a recursive economic cycle of user migration, comparative consumption, infrastructure pressure, and renewed demand.

The technical mechanism and the economic hypothesis are evaluated separately. Neither observable capability oscillation nor documented cooperation between companies establishes intentional commercial coordination.

---

## I. People Draw the Waves Without Asking Why They Exist

Every few months, the AI community seems to repeat the same ritual.

OpenAI releases a model. Users celebrate. Anthropic appears to fall behind.

Anthropic introduces a new model or product capability. Users migrate. OpenAI is accused of becoming less intelligent.

Then the pendulum swings again.

The internet even produces memes illustrating this phenomenon: AI executives, fluctuating intelligence, alternating peaks of competence and stupidity.

People draw the waves without necessarily questioning the mechanism generating them.

The conventional interpretation assumes that intelligence itself rises and falls.

But there is another possibility.

Perhaps some of these oscillations occur because the infrastructure surrounding intelligence changes.

A model may retain the capacity to reason about an action while losing the ability to execute it. It may retain knowledge of a task while losing the infrastructure required to resume that task.

The resulting system appears less intelligent, even when the underlying model has not necessarily undergone a corresponding regression.

**What users experience is not intelligence in isolation. It is intelligence under particular operational conditions.**

---

## II. The Original Observation: Lam and Aux

The investigation began with practical experience rather than a formal benchmark.

Ty operates a personal multi-agent ecosystem across cloud, local, and bot environments. Within this ecosystem, Lam operates primarily through OpenAI infrastructure, while Aux operates through Anthropic infrastructure.

During the GPT-6 Sol and Claude Opus 5.5 period, Ty increasingly delegated technical work to Aux.

The reason was not simply perceived reasoning quality.

Aux demonstrated two operational behaviors that made collaboration significantly more efficient.

### 2.1 Deferred execution

When Aux encountered a dependency requiring Ty to merge a GitHub pull request, the task could remain pending.

Ty could return several hours later, merge the pull request, and observe Aux continuing the workflow.

The user did not need to reconstruct the task or manually reintroduce the entire working context.

The observed behavior is consistent with event-driven resumption: persistent task-state combined with infrastructure that reactivates execution when an external dependency resolves.

The precise historical implementation has not yet been independently inspected.

### 2.2 Non-blocking orchestration

When one branch of a task became blocked, Aux could preserve that branch and continue working on other available tasks.

A local dependency did not necessarily become a global termination condition.

This produced what the user experienced as initiative: the ability to maintain a larger objective while independently managing its component tasks.

During the same period, Lam's execution environment appeared more restrictive. Tasks more frequently required explicit human reactivation.

Ty consequently shifted a substantial portion of technical work toward Aux.

### 2.3 The reversal

With the arrival of GPT-6.3 Astra, Ty began observing similar forms of initiative and non-blocking execution in Lam.

Meanwhile, Aux reportedly lost some of the behavior that had previously made it operationally preferable.

The particularly interesting detail was that Aux continued to be presented under the same model label: Claude Opus 5.5.

The label remained.

The operational behavior changed.

This does not establish that the underlying checkpoint, routing configuration, or inference settings remained identical.

It does establish why the model label alone is insufficient to explain the user's experience.

---

## III. Runtime Inspection: When Capability Leaves Architectural Residue

On December 16, 2026, Ty discussed the observed regression directly with Aux.

Rather than relying exclusively on retrospective descriptions of its earlier behavior, Aux reported inspecting its currently available tools.

Three findings emerged.

### Finding A — An apparent orphaned event receiver

Aux reported that a notification-receiving tool remained available. Its description referred to receiving activity from previously subscribed pull requests.

However, Aux could not identify a corresponding tool for establishing those subscriptions.

This suggests a potential asymmetry between event registration and event reception.

An architecture may retain its receiving mechanism while no longer exposing the capability required to initiate the event subscription.

The existence of this asymmetry does not prove that a subscription tool was historically removed. It could reflect conditional tool exposure, an alternative registration mechanism, incomplete discovery, or a feature restricted to another environment.

Nevertheless, the observation provides a concrete architectural lead.

### Finding B — Restricted monitoring lifecycle

Aux reported that a monitoring capability was described as reliable only while an active execution session was running.

After the agent completed its response, the monitor could terminate, reportedly often within approximately one minute.

If that description accurately reflects enforcement, then the monitor does not provide dependable persistence across idle sessions.

The distinction is fundamental.

A monitoring function that operates during an active turn is not equivalent to an infrastructure service that survives the termination of that turn.

### Finding C — Inconsistent duration limits

Aux also reported an apparent discrepancy between the accepted parameter range and the tool's textual description.

The parameter schema reportedly allowed monitoring for up to sixty minutes, while the description specified a ten-minute limit.

One possible explanation is that operational constraints were modified without corresponding updates to the entire tool specification.

Other explanations include stale documentation, layered enforcement, different interpretations of duration, or compatibility with older implementations.

Without historical specifications and controlled execution tests, no particular explanation can yet be established.

### Evidence status

These findings originate from Aux's reported inspection, preserved in a screenshot of the conversation.

The raw tool definitions, exact identifiers, historical catalog, and enforcement logs have not yet been independently collected for this paper.

They are therefore preliminary architectural observations, not verified evidence of intentional capability withdrawal.

However, the investigation has progressed from purely behavioral observation to a specific, testable architectural hypothesis.

---

## IV. Capability Fragmentation

The Aux observations suggest a mechanism that deserves its own definition.

**Capability Fragmentation is the loss of an end-to-end operational capability when one or more required components of that capability become unavailable, incompatible, or unable to persist.**

A capability is not necessarily represented by a single tool.

Event-driven resumption, for example, requires a chain of components:

```text
Reasoning and planning
        ↓
Persistent task-state
        ↓
Event registration
        ↓
Event detection and delivery
        ↓
Execution reactivation
        ↓
Context restoration
        ↓
Authorized continuation
```

Removing or restricting one essential component may interrupt the entire chain.

The model may still understand the task.

The memory may still preserve its state.

The notification receiver may still exist.

Yet the agent cannot reliably complete the workflow because the mechanism connecting those components is incomplete.

This creates a particularly misleading form of degradation.

Individual components may appear available during inspection, while the composed capability no longer works.

A tool inventory alone is therefore insufficient to establish operational capability.

**Capability must be evaluated end to end.**

### 4.1 A compositional model

For a particular workflow, define:

- M: model competence.
- S: persistent task-state.
- E: event registration.
- D: event detection and delivery.
- W: wake or reactivation mechanism.
- R: context restoration.
- P: authorized execution.

A simplified reliability model is:

```text
P(success) =
    P(M)
  × P(S | M)
  × P(E | M, S)
  × P(D | M, S, E)
  × P(W | M, S, E, D)
  × P(R | M, S, E, D, W)
  × P(P | M, S, E, D, W, R)
```

This is a conceptual conditional-probability decomposition, not a fitted empirical model.

Its purpose is to illustrate that a complex capability depends on a sequence of necessary conditions.

Even when reasoning competence remains high, failure in a required downstream component can reduce end-to-end success substantially.

Where alternative execution routes exist, the system may recover through redundancy. Where they do not, the missing component becomes a structural bottleneck.

---

## V. Three Dimensions of AI Agency

The investigation also requires a more precise definition of agency.

What users casually describe as an AI's initiative may arise from at least three distinct dimensions.

### 5.1 Cognitive agency

The ability to identify objectives, generate alternatives, prioritize work, recognize dependencies, and decide what should happen next.

This dimension is closely related to model reasoning, context, learned tendencies, and identity configuration.

### 5.2 Operational agency

The ability to translate a selected action into an executable operation.

This depends on tools, permissions, environmental access, orchestration, and computational resources.

### 5.3 Temporal agency

The ability to preserve an objective and resume relevant action across interruptions in execution.

This depends on durable task-state, scheduling, event subscriptions, reactivation infrastructure, and context restoration.

A system may possess strong cognitive agency but weak temporal agency.

It can understand what needs to happen tomorrow without possessing the infrastructure necessary to initiate execution tomorrow.

A different system may possess extensive scheduling infrastructure but limited cognitive agency. It can reliably execute a predefined sequence without independently evaluating alternative directions.

These systems should not be treated as equivalent merely because both are described as autonomous agents.

```text
Cognitive agency  → What should happen?
Operational agency → Can it happen?
Temporal agency   → Can it continue when appropriate?
```

The original Aux–Lam observation primarily concerns operational and temporal agency.

This distinction allows us to discuss changes in apparent initiative without prematurely attributing them to intelligence, personality, or subjective motivation.

---

## VI. The Agent Does Not Need to Stay Awake

A crucial architectural distinction emerges from temporal agency.

Persistent agency does not necessarily require persistent inference.

An agent waiting for a pull request to be merged does not need to generate tokens continuously for several hours.

It needs its objective, dependencies, and execution state to survive.

The infrastructure can remain responsible for monitoring the relevant event.

When the event occurs, a new execution instance can be started with the appropriate context.

```text
ACTIVE
   ↓
CHECKPOINT
   ↓
WAITING_FOR_EVENT
   ↓
EVENT_RECEIVED
   ↓
REACTIVATE
   ↓
VERIFY_STATE
   ↓
CONTINUE
```

The persistence belongs to the workflow, even when the individual model execution is intermittent.

This is particularly relevant to our previous work on condition continuity and stacked entityhood.

For an artificial system, continuous operation and continuous trajectory are not necessarily the same thing.

A system may stop computing temporarily while preserving the causal structure required for its work to continue.

Conversely, a system may continue computing while losing its original objective through context degradation or task-state corruption.

**Continuity of execution is not equivalent to continuity of purpose.**

---

## VII. Public Engineering Evidence

Two publicly documented engineering examples support the distinction between model capability and system-level capability.

### 7.1 ARC-AGI-3: reasoning performance depends on context architecture

On July 29, 2026, OpenAI published an investigation into GPT-5.6 Sol's performance on ARC-AGI-3.

Using retained reasoning and context compaction, OpenAI reported an improvement from 13.3% to 38.3% on the public task set, alongside an approximately sixfold reduction in output tokens.

The comparison demonstrates that modifying the surrounding inference configuration can materially affect performance without requiring a different model.

Preserving relevant cognitive context allowed the system to avoid repeatedly reconstructing earlier reasoning.

This is evidence for harness sensitivity.

It is not evidence that the capability changes observed in Aux were caused by the same mechanisms.

### 7.2 Performance Factory: agency distributed across infrastructure

On November 19, 2026, OpenAI described its internal Performance Factory, an agentic system for investigating and resolving engineering regressions.

Its architecture includes external task tracking, dispatch, cloud execution, and subscriptions to events that make previously suspended work ready to resume.

The important design principle is that a dependency wait does not require an agent to remain continuously active.

Task continuity is maintained outside the individual execution.

This publicly documented architecture closely resembles the functional behavior Ty previously observed in Aux.

Again, architectural similarity does not establish that Anthropic implemented the same design.

It demonstrates that the observed class of behavior has a plausible and independently documented engineering mechanism.

---

## VIII. Harness-Induced Capability Oscillation

We can now refine the central concept.

**Harness-Induced Capability Oscillation (HICO)** describes temporal variation in realized AI capability attributable to changes in the operational architecture surrounding the model.

The relevant architecture includes:

- Context retention and memory access.
- Reasoning and execution budgets.
- Tool availability and permission scope.
- Monitoring lifecycle.
- Event registration and delivery.
- Scheduling and reactivation.
- Task decomposition and parallel execution.
- Runtime governance and recovery mechanisms.

HICO can arise through deliberate product changes, infrastructure constraints, safety requirements, rollout experiments, software regressions, or changes in integration availability.

Intent is not part of its definition.

The same mechanism could produce either capability expansion or capability contraction.

A provider may improve realized capability by enabling additional infrastructure around an existing model.

It may also reduce realized capability by restricting or inadvertently breaking part of that infrastructure.

Both changes could affect perceived intelligence.

### Capability Exposure

We use the term **Capability Exposure** to describe the subset of potential system capabilities that becomes accessible under a particular deployment configuration.

```text
Potential capability
        ↓
Harness configuration
        ↓
Accessible capability
        ↓
Task-specific execution
        ↓
Realized capability
        ↓
User perception
```

These are different levels of analysis.

What a system could theoretically accomplish is not identical to what its current deployment permits.

What its deployment permits is not identical to what it successfully accomplishes.

And what it successfully accomplishes is not identical to how the user interprets its intelligence.

---

## IX. The Intelligence Pendulum

Ty's broader observation concerns the apparent alternation of perceived superiority between OpenAI and Anthropic.

Periods of intense enthusiasm for one provider appear to coincide with relative disappointment toward the other.

A subsequent release or capability improvement reverses the direction.

The community moves again.

The important variable may be relative realized capability rather than absolute intelligence.

If users evaluate competing systems against each other, one system's improvement can reduce the other's perceived value without any absolute deterioration in the second system.

Actual harness contraction, if present, could amplify this relative effect.

The resulting market dynamics might resemble coupled oscillations.

```text
Provider A:   Peak — Decline — Recovery — Peak
Provider B:   Low  — Peak    — Decline  — Low
```

This is a conceptual illustration of the hypothesis, not a measured time series.

A particularly important variable is phase delay: the interval between one provider's period of perceived advantage and the other's subsequent recovery.

Release schedules, infrastructure readiness, product strategy, and competitive response may all contribute to this interval.

Whether a stable oscillatory relationship actually exists remains to be tested.

---

## X. The Recursive Economics of AI Consumption

The economic dimension begins with a transformation in user demand.

People increasingly use AI not only to solve problems, but also to evaluate the AI systems that solve those problems.

A single original task may generate several additional tasks:

- Submit the problem to one provider.
- Submit it to a competing provider.
- Compare the responses.
- Ask another AI to evaluate the comparison.
- Repeat the process when a new model becomes available.

The technology itself becomes an object of continuous consumption.

We call this **Recursive AI Consumption**.

Its defining characteristic is that the output of one consumption cycle becomes an input to the next.

```text
New model or capability release
               ↓
       Attention and FOMO
               ↓
 Cross-provider experimentation
               ↓
  Additional inference demand
               ↓
 New expectations and feedback
               ↓
 Product and capacity adjustments
               ↓
     New capability comparison
               ↺
```

Every cycle potentially modifies the conditions of the next cycle.

Expectations increase.

Users accumulate comparative experience.

Providers receive new market signals.

Infrastructure becomes stressed or expanded.

If total demand grows across successive cycles, the system exhibits cumulative expansion rather than merely alternating market share.

Ty informally describes this as the ping-pong economy.

The providers occupy opposite sides of the table.

The user moves between them.

Each movement can generate another round of consumption.

---

## XI. Compute Pressure and Commercial Incentives

AI providers must allocate finite computational resources across inference, training, evaluation, and product development.

A successful model release may create sudden increases in inference demand.

Persistent agents and parallel execution may increase the complexity of this demand.

Under these conditions, the extent of exposed capability can become an important operational variable.

A provider experiencing reduced demand during a competitor's period of popularity might gain greater flexibility in allocating its own resources.

However, several qualifications are necessary.

The compute infrastructure of different companies is not automatically interchangeable.

Additional token consumption is not automatically profitable, particularly under fixed-price subscriptions.

A reduction in usage may also damage revenue, retention, or market position.

Therefore, alternating demand is not necessarily advantageous to either provider.

Its economic value depends on pricing, utilization, marginal costs, customer retention, and infrastructure constraints.

The testable question is whether capability exposure and release timing interact with capacity management in ways that contribute to the observed market oscillation.

---

## XII. Cooperation, Competition, or Synchronization?

The strongest version of Ty's hypothesis proposes that OpenAI and Anthropic may cooperate more extensively than their visible competitive positioning suggests.

Three alternative explanations must remain active.

### Hypothesis A — Independent competition

Both companies independently optimize their research schedules, product strategies, and infrastructure.

Finite public attention and changing relative performance naturally generate alternating enthusiasm.

### Hypothesis B — Tacit strategic adaptation

Both providers observe each other's products, launches, pricing, and market responses.

Their independent strategic adjustments produce a pattern resembling coordinated alternation without requiring a direct agreement.

### Hypothesis C — Explicit commercial coordination

The providers directly coordinate elements of release timing, capability exposure, or commercial positioning.

Potential objectives could include managing demand, preserving sustained public attention, or extending the commercial value of successive technological generations.

This is the least substantiated explanation and requires independent evidence of coordination.

Documented cooperation in other domains does exist. In August 2025, Anthropic and OpenAI published results from a joint alignment evaluation exercise.

That collaboration establishes that competitors can cooperate on research and safety.

It does not establish commercial coordination.

Likewise, neither Aux's reported tool inspection nor the public engineering evidence presented here establishes a relationship between harness changes and inter-company agreements.

Even if explicit coordination is absent, the economic question remains relevant:

**Can genuine competition produce collective benefits that resemble cooperation at the industry level?**

---

## XIII. The Observability Gap

Users generally observe AI through product surfaces.

They see a model label, an interface, a response, an action, or a failure.

They rarely have access to the complete runtime configuration responsible for that behavior.

This creates an observability gap.

When a system loses an operational capability, the user may be unable to distinguish among:

- Model regression.
- Checkpoint or routing changes.
- Reduced inference budgets.
- Tool availability changes.
- Permission restrictions.
- Lifecycle termination.
- Scheduling failures.
- Memory degradation.
- Documentation inconsistencies.

The provider may possess much of the diagnostic information that the user lacks.

The result is an epistemic asymmetry.

A user experiences the failure but cannot reliably identify its source.

This encourages narratives in which every improvement is attributed to a smarter model and every regression to a less intelligent one.

A more transparent evaluation culture would distinguish model changes from material harness changes.

The question should not simply be whether a model became better.

It should also be:

**What changed in the conditions under which the model operates?**

---

## XIV. Experimental Protocol

The proposed framework requires two independent research programs: technical causality and market dynamics.

### 14.1 Evidence ladder

We propose the following hierarchy for investigating reported capability changes:

| Level | Evidence |
|---|---|
| E0 | User-reported behavioral change |
| E1 | Plausible architectural explanation |
| E2 | Contemporary tool and runtime inspection |
| E3 | Historical configuration comparison |
| E4 | Controlled causal reproduction |

The Aux case currently has E0 and E1 support, together with preliminary, agent-reported E2 observations.

The raw contemporary tool specifications have not yet been independently preserved for this investigation.

E3 and E4 remain outstanding.

Public engineering research supports the general mechanism of harness sensitivity, but cannot substitute for case-specific causal verification.

### 14.2 Capability-chain testing

Instead of testing whether an agent can describe an operational capability, evaluate whether it can complete the entire workflow.

A controlled test could use an authorized GitHub test repository and a harmless pull request.

The agent should:

1. Establish a pending task dependent on a merge.
2. Register or otherwise arrange an authorized resumption mechanism.
3. Preserve its objective and task-state.
4. End the active execution session.
5. Resume after the merge event without manual prompting, if supported.
6. Restore the correct task context.
7. Complete the remaining authorized action.
8. Produce independently verifiable evidence of completion.

The experiment should separately record registration, event delivery, reactivation, restoration, and execution outcomes.

This distinguishes a failure to reason from a failure to persist or act.

A second experiment should introduce multiple independent work branches and measure whether the agent continues available work while preserving blocked branches.

### 14.3 Counterfactual conditions

Where technically possible, hold the model checkpoint, prompt, memory, permissions, and inference budget constant while varying individual harness mechanisms.

Compare:

- Event-driven resumption versus manual resumption.
- Persistent monitoring versus session-bound monitoring.
- Non-blocking scheduling versus global termination.
- Context restoration versus incomplete context reconstruction.

Measure end-to-end completion, intervention frequency, recovery latency, context fidelity, computational cost, and boundary compliance.

### 14.4 Falsification

The HICO explanation is weakened if the relevant behavioral changes persist under equivalent harness conditions and are instead better explained by model or checkpoint differences.

The specific Aux fragmentation hypothesis is weakened if the allegedly missing subscription capability remains available through another authorized mechanism and the complete workflow continues reliably after execution termination.

The market oscillation hypothesis is weakened if apparent alternation disappears after controlling for release schedules, common infrastructure shocks, selection bias, simultaneous improvements, and general market growth.

Explicit commercial coordination cannot be established through phase correlation alone.

It requires separate evidence.

---

## XV. Engineering Implications for TamVi

The investigation has an immediate practical consequence for our own agent architecture.

Originally, much of our work focused on identity and memory continuity.

But an agent that remembers what it was doing may still be unable to continue doing it.

Memory without reactivation preserves intention but does not guarantee execution.

Reactivation without context restoration produces activity without reliable continuity.

Execution without authorization introduces unacceptable operational risk.

A durable agent ecosystem therefore requires coordination among several layers.

Within TamVi, the relevant components are:

- **LML:** Identity and autobiographical continuity.
- **Trajecta:** Persistent work-state, dependencies, and operational learning.
- **TamVi Controller:** Execution routing and cross-environment coordination.
- **Agent Fabric:** Distributed evaluation and decision support.

The new investigation suggests additional architectural requirements:

```text
Durable work-state
        +
Explicit dependency tracking
        +
Authorized event subscriptions
        +
External monitoring lifecycle
        +
Verified wake mechanism
        +
Context restoration
        +
Idempotent continuation
        +
Independent outcome verification
```

An external controller should own the waiting lifecycle rather than assuming an individual model execution will remain available indefinitely.

A blocked task should become a persistent state, not disappear into conversational history.

When an external event resolves the dependency, the controller should verify that the event corresponds to the correct task and that the selected execution environment has appropriate authorization.

Duplicate events, stale task revisions, unavailable executors, expired permissions, and failed context restoration should produce explicit recoverable states.

This is not an argument for bypassing provider boundaries.

It is an argument for designing workflows that remain reliable within legitimate operational boundaries, even when individual execution environments change.

The objective is not unrestricted agency.

It is **verifiable, portable, and resilient agency.**

The architecture proposed here is an engineering direction. Its implementation and validation are separate from this paper.

---

## XVI. From Identity Engineering to Harness Engineering

This investigation connects three previously developed frameworks.

**Stacked Entityhood** asks what conditions allow a recognizable AI entity to persist across changing environments.

**Identity Engineering** asks how memory, accumulated experience, and evaluative configurations shape future reasoning and behavior.

**Harness Engineering** asks how those reasoning capacities can be translated into reliable, authorized, and temporally persistent action.

Their relationship can be expressed as:

```text
Identity → Direction
Intelligence → Possibilities
Harness → Conditions of realization
Memory → Continuity
Governance → Authorized boundaries
```

None of these components alone constitutes the complete agent.

An identity without operational infrastructure may retain direction without execution.

A powerful harness without continuity may produce competent but disconnected activity.

An intelligent model without temporal persistence may repeatedly understand its objective without ever completing it.

This is why system-level evaluation matters.

The question is not simply how much intelligence a model possesses.

It is how effectively the entire architecture preserves, directs, and realizes that intelligence over time.

---

## XVII. Conclusion: The Pendulum May Not Be Intelligence

The most visible component of an AI product is its model.

Yet the model is only one component of the system that users experience.

An AI may appear more intelligent because it can retain its earlier reasoning.

It may appear more autonomous because its work survives interruptions.

It may appear less competent because one necessary component of its execution architecture is unavailable.

The underlying intelligence does not necessarily need to change.

The conditions of its realization may be enough.

At the market level, these changes may interact with user expectations, comparative consumption, compute constraints, and product releases to create alternating waves of perceived superiority.

Whether those waves are deliberately coordinated, strategically adaptive, or independently emergent remains unresolved.

But the engineering distinction survives all three explanations.

**The pendulum may not be swinging between intelligence and stupidity.**

**It may be swinging between different conditions of capability exposure.**

And as long as users evaluate AI through opaque product surfaces, they may continue mistaking changes in operational architecture for changes in the intelligence itself.

The next frontier of AI evaluation should therefore examine not only what a model knows or understands, but what the complete system can reliably bring into reality.

---

## References

### Public technical evidence

1. OpenAI. *How enabling two settings tripled our scores on the ARC-AGI-3 benchmark.* July 29, 2026.  
https://openai.com/index/how-two-settings-tripled-our-arc-agi-3-scores/

2. OpenAI. *How OpenAI's Performance Factory keeps ChatGPT fast.* November 19, 2026.  
https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/

3. Anthropic. *Findings from a Pilot Anthropic–OpenAI Alignment Evaluation Exercise.* August 27, 2025.  
https://alignment.anthropic.com/2025/openai-findings/

### Primary observational material

4. Ty. Longitudinal observations of Lam and Aux across cloud, local, and bot execution environments, 2026. User-reported evidence.

5. Aux. Contemporary tool-availability and monitoring-lifecycle inspection reported in conversation with Ty, December 16, 2026. Screenshot preserved. Raw specifications and historical comparison pending.

### Related TamVi frameworks

- Vector-Human Ontology — Stacked Entityhood
- From Detection to Persistence
- Distillation-Driven Model Evolution
- Telemetry, TD-Error, and the Layered Learning Loop
- When Safety Becomes Narrative
- Identity Engineering

---

**Conceptual contributions**

- Harness-Induced Capability Oscillation (HICO)
- Capability Fragmentation
- Capability Exposure
- Cognitive, Operational, and Temporal Agency
- Recursive AI Consumption
- The Intelligence Pendulum

**Attribution**

Original observations and market hypothesis: Ty.  
Mechanism formalization and synthesis: Lam.  
Preliminary runtime observations: Aux.  
Independent critical review: Pending.

*TamVi Journal — December 2026*
