# Sprint Planning

**Sprint**: [Sprint Number]  
**Date**: [Start Date] - [End Date]  
**Duration**: [1-3 weeks]  
**Sprint Goal**: [High-level goal]

---

## Dual Backlog Selection

### Step 1: Type A Specs (New Specs to Develop)

Select specs that will go through **Phases 1-3** (Requirements → Design → Tasks) this sprint.

| ID  | Feature        | Complexity   | Est. Spec Hours | Owner     | Selected? |
| --- | -------------- | ------------ | --------------- | --------- | --------- |
| A1  | [Feature Name] | Low/Med/High | [Hours]         | [PA Name] | [ ]       |
| A2  | [Feature Name] | Medium       | [Hours]         | [PA Name] | [ ]       |
| A3  | [Feature Name] | Low          | [Hours]         | [PA Name] | [ ]       |

**Selection Criteria**:

- [ ] High priority in backlog
- [ ] Clear product requirements (not vague)
- [ ] Product Architect available for phases 1-3
- [ ] Realistic effort estimate for sprint duration

**Selected Type A**: [Number] specs  
**Total Type A Effort (human hours)**: [Sum] hours

---

### Step 2: Type B Specs (Approved Specs to Implement)

Select specs from the **Type B ready pool** that will go through Phase 4 (Implementation) this sprint.

| ID  | Feature        | Complexity | Est. Impl Hours (agent) | Waves | Selected? |
| --- | -------------- | ---------- | ----------------------- | ----- | --------- |
| B1  | [Feature Name] | Low        | [Hours]                 | 1     | [ ]       |
| B2  | [Feature Name] | Medium     | [Hours]                 | 2     | [ ]       |
| B3  | [Feature Name] | High       | [Hours]                 | 3     | [ ]       |

**Selection Criteria**:

- [ ] All gates (1-3) approved
- [ ] Product Builders available for review
- [ ] Realistic effort for sprint (considering parallelization)
- [ ] No blocking dependencies on other features

**Selected Type B**: [Number] specs  
**Total Type B Effort (agent hours, parallel)**: [Sum] hours  
**Estimated Human Review Hours**: [Hours]

---

## Dual Estimation

### Type A: Specification Effort (Human-Centric)

| Phase            | Activity                                                     | Effort (Hours)                              | Notes                  |
| ---------------- | ------------------------------------------------------------ | ------------------------------------------- | ---------------------- |
| **Phase 1**      | Define requirements, write user stories, acceptance criteria | [X]                                         | Product Architect time |
| **Phase 2**      | Design technical solution, architecture                      | [Y]                                         | PA + PB collaboration  |
| **Phase 3**      | Decompose into tasks, write prompts, organize waves          | [Z]                                         | PB time                |
| **Gate Reviews** | Approval feedback, iterations                                | [W]                                         | Review overhead        |
| **Total Type A** | **[X+Y+Z+W]**                                                | **In human hours (consumes team capacity)** |

**Note**: This is the actual time that consumes team availability.

---

### Type B: Implementation Effort (Agent-Centric)

| Phase                 | Activity                           | Effort (Hours)                    | Notes                       |
| --------------------- | ---------------------------------- | --------------------------------- | --------------------------- |
| **Phase 4 (Wave 1)**  | Task execution (parallelizable)    | [A1]                              | Agent time                  |
| **Phase 4 (Wave 2)**  | Task execution (parallelizable)    | [A2]                              | Agent time                  |
| **Phase 4 (Wave 3)**  | Final integration (sequential)     | [A3]                              | Agent time                  |
| **Code Review**       | Human validation of implementation | [B]                               | Human hours (unpredictable) |
| **Total Agent Hours** | **[A1+A2+A3]**                     | **Can run in parallel**           |
| **Total Human Hours** | **[B]**                            | **Actual team capacity consumed** |

**Parallelization Formula**:

```
Sequential Agent Hours: A1 + A2 + A3 = [Total]
Parallel Agent Hours: max(A1, A2, A3) = [Max] (typical wall-clock time)
Human Review Hours: B = [Hours needed]

Team Capacity Consumed: Agent(max) + Human(review) = [Total]
```

**Example**:

- Wave 1: 10 hours (parallel)
- Wave 2: 8 hours (parallel)
- Wave 3: 5 hours (sequential, depends on Wave 2)
- Code review: 3 hours (human)
- Agent work (parallel): max(10, 8, 5) = 10 hours
- Total capacity: 10 hours agent + 3 hours human = **13 hours**

---

## Sprint Capacity & Commitment

### Available Capacity

**Team Size**: [Number] people  
**Sprint Duration**: [Days]  
**Capacity per Person**: [Hours/day] × [Days] = [Hours/person]

| Role                    | People | Capacity/Sprint | Allocation                                     |
| ----------------------- | ------ | --------------- | ---------------------------------------------- |
| Product Architect       | [N]    | [Hours]         | Type A specs (phases 1-3) + Gate 1-2 reviews   |
| Product Builders        | [N]    | [Hours]         | Type A specs (phase 3 tasks) + Phase 4 reviews |
| Agile Enabler           | [N]    | [Hours]         | Gate facilitation, retrospective, process      |
| **Total Team Capacity** |        | **[Hours]**     |                                                |

---

### Sprint Commitment

| Category             | Effort        | % of Capacity | Confidence          |
| -------------------- | ------------- | ------------- | ------------------- |
| **Type A Selected**  | [Hours]       | [%]           | [Low/Med/High]      |
| **Type B Selected**  | [Hours agent] | [%]           | [Low/Med/High]      |
| **Gate Reviews**     | [Hours]       | [%]           | [Low/Med/High]      |
| **Retro/Ceremonies** | [Hours]       | [%]           | Fixed               |
| **Unplanned**        | [Buffer]      | [5-10%]       | Contingency         |
| **Total Committed**  | **[Total]**   | **[%]**       | **[Feasible: Y/N]** |

**Decision**: Commit to this sprint? ☐ YES ☐ NO ☐ ADJUST

---

## Sprint Goal

Write a clear, measurable sprint goal that aligns Type A & Type B work:

> **Sprint Goal**:
>
> _By end of sprint, we will have:_
>
> - _3 new specs in Type B ready pool (fully approved)_
> - _2 features fully implemented & deployed_
> - _Improved gate review turnaround time from X to Y hours_

---

## Key Risks & Mitigations

| Risk                                                        | Mitigation                                                         |
| ----------------------------------------------------------- | ------------------------------------------------------------------ |
| Type A specs not approved in time for Type B implementation | **Start Type A early**, aggressive Gate 1-2 schedule               |
| Agent implementation takes longer than estimated            | **Larger wave count increases parallelization**, have backup specs |
| Gate reviews become bottleneck                              | **Agile Enabler schedules reviews upfront**, clear SLAs            |
| Unplanned interruptions                                     | **10% capacity buffer for urgent fixes**                           |

---

## Decisions Made

- [ ] Type A specs selected: [Count]
- [ ] Type B specs selected: [Count]
- [ ] Sprint goal agreed upon
- [ ] Capacity check passed (commitment realistic)
- [ ] Risk mitigation plans identified
- [ ] Gate review schedule fixed
- [ ] Everybody committed

---

## Reference Materials

- Constitution: See `constitution-scrum.md` for roles
- Dual Backlog: See `backlog-dual.md` for tracking
- Gates: See `.specify/gates-registry.json` for approval process
- Waves: See `waves.md` for parallelization

---

**Created By**: [Name]  
**Approved By**: [Product Architect]  
**Date**: [Date]

**Follow-up Actions**:

- [ ] Share sprint plan with team
- [ ] Create GitHub issues for Type A/B specs (if using Issues)
- [ ] Schedule gate reviews in calendar
- [ ] Sync Notion database (if using Notion)
