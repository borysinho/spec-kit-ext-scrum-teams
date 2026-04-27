# SCRUM Constitution with SDD Integration

## Project Principles

Define the core values and development guidelines for your team.

### 1. Code Quality Standards

- **Spec Adherence**: All implementation must match specification from `/speckit/feature.md`
- **Atomic Commits**: One commit per task (enables bisection, clear traceability)
- **Minimal Viable Completeness**: Each task must be fully functional (not partial)

### 2. Testing Standards

- Unit tests for all business logic
- Integration tests for cross-feature interactions
- Acceptance criteria from spec must be verifiable by tests

### 3. Documentation Standards

- Specs are living documents, maintained through project lifecycle
- Specifications define "what" and "why"; code comments explain "how"
- Architecture decisions recorded in design phase artifacts

## SCRUM Team Roles (Adapted for SDD + AI)

### Product Architect

**Responsibility**: Define what to build, validate product coherence  
**In SDD**: Designer and approver of specifications

**Key Activities**:

- **Phase 1 (Requirements)**: Define user stories with clear acceptance criteria (EARS notation)
- **Phase 2 (Design)**: Validate technical coherence with architecture
- **Approval**: Gate 1 (requirements) and Gate 2 (design)
- **Daily Standups**: Report spec status, blockers, deviations

**Collaboration**: Works with Product Builders to ensure design is viable; works with Agile Enabler to prioritize reviews

---

### Product Builders (Implementation Orchestrators)

**Responsibility**: Orchestrate agents, not write code  
**In SDD**: Translate specs into designs, break into tasks, review implementations

**Key Activities**:

- **Phase 1**: Contribute technical knowledge to refine requirements
- **Phase 2**: Design technical solution coherent with architecture
- **Phase 3**: Decompose design into atomic tasks (1-3 files each), create structured prompts
- **Phase 3**: Organize tasks into waves for parallelization
- **Approval**: Gate 3 (technical task coverage)
- **Phase 4**: Review agent outputs, validate compliance with spec, approve PR/merge
- **Daily Standups**: Report task completion, blocked tasks, implementation deviations

**Collaboration**: Works with Product Architect on design; works with Agile Enabler on gate facilitation

---

### Agile Enabler (Facilitator)

**Responsibility**: Ensure process rigor without creating bottlenecks  
**In SDD**: Facilitate approval gates

**Key Activities**:

- **Gate Scheduling**: Ensure gates are reviewed with appropriate rigor (not skipped)
- **Gate Moderation**: Facilitate discussions when approval feedback is unclear
- **Process Health**: Detect when process is too rigid (over-specification) or too loose (under-specification)
- **Velocity Tracking**: Monitor SLA adherence for gates, identify delays
- **Retro Facilitation**: Lead retrospective discussions on process effectiveness
- **Anti-pattern Detection**: Monitor for theater, zombie docs, SDD-as-control patterns

**Collaboration**: Works with whole team to maintain process; escalates process issues to Product Architect

---

### Stakeholders

**Responsibility**: Provide business context  
**In SDD**: Inspect specifications, provide early feedback

**Key Activities**:

- **Sprint Planning**: Provide prioritization input for backlog
- **Sprint Review**: Inspect delivered functionality AND specs for next sprint
- **Feedback**: Comment on specs (easier to change than code)

---

## SDD Four-Phase Workflow

### Phase 1: Requirements (Discovery → Specification)

**Question**: Are we solving the right problem?

**Input**: User needs, business goals  
**Process**: Define user stories with acceptance criteria (EARS format)  
**Output**: `spec.md` (requirements document)  
**Gate 1**: Product Architect + Team

---

### Phase 2: Design (Specification → Technical Plan)

**Question**: Is this viable and coherent with our architecture?

**Input**: Approved requirements  
**Process**: Define technical solution, architecture decisions, affected files  
**Output**: `plan.md` (design document)  
**Gate 2**: Product Architect + Product Builders

---

### Phase 3: Tasks (Design → Execution Plan)

**Question**: Will these tasks produce the design?

**Input**: Approved design  
**Process**: Decompose into atomic tasks, create structured prompts, organize into waves  
**Output**: `tasks.md` (task list with prompts)  
**Gate 3**: Product Builders (technical criterion)

---

### Phase 4: Implementation (Execution → Production)

**Question**: Does the code match the spec?

**Input**: Approved tasks  
**Process**: Agents execute tasks in parallel (by waves), one atomic commit per task  
**Output**: Code, tests, PR/merge
**Final Review**: Code review against spec (not reviewer preference)

---

## Approval Gates (Puertas)

### Gate 1: Requirements Approval

**Owner**: Product Architect  
**SLA**: 4 hours (startup), 24 hours (mid-market)  
**Criteria**:

- ✓ Acceptance criteria are verifiable
- ✓ Scope is realistic for this sprint
- ✓ No hidden requirements (security, accessibility, i18n)
- ✓ Aligns with product direction

**Blocking**: Cannot proceed to Phase 2 without approval

---

### Gate 2: Design Approval

**Owner**: Product Architect + Product Builders  
**SLA**: 4 hours (startup), 24 hours (mid-market)  
**Criteria**:

- ✓ Design respects existing patterns
- ✓ Technical decisions are justified
- ✓ Affected files/modules identified
- ✓ Dependencies explicit
- ✓ No architectural conflicts

**Blocking**: Cannot proceed to Phase 3 without approval

---

### Gate 3: Tasks Approval

**Owner**: Product Builders  
**SLA**: 2 hours (startup), 4 hours (mid-market)  
**Criteria**:

- ✓ Tasks cover all design requirements
- ✓ Dependencies correctly ordered
- ✓ Prompts are precise and actionable
- ✓ Success criteria are evaluable
- ✓ Wave organization maximizes parallelization

**Blocking**: Cannot proceed to Phase 4 without approval

---

### Final Review: Implementation

**Owner**: Product Builders + Code Review  
**SLA**: 4 hours (startup), 24 hours (mid-market)  
**Criteria**:

- ✓ Code matches all success criteria from tasks
- ✓ All commits are atomic (one per task)
- ✓ Spec has been updated if implementation deviated
- ✓ Tests pass, coverage maintained
- ✓ Code quality acceptable

**Blocking**: Cannot merge without approval

---

## Autonomous Decision Boundaries

Use the `boundaries.yml` file to define which decisions are:

- **Always** (autonomous): Routine, low-risk, agent can decide alone
- **Ask First**: High-impact, requires human review before decision
- **Never**: Prohibited (security, architecture, compliance)

Example:

```yaml
variable_naming:
  rule: Always
  reason: "Routine naming conventions, follows linter rules"

api_endpoint_design:
  rule: Ask First
  reason: "High-impact, affects integration with other services"

bypassing_security_checks:
  rule: Never
  reason: "Compliance requirement, never allow"
```

---

## Sprint Structure

### Sprint Duration

- **Default**: 2 weeks (14 days)
- **Adjustable**: 1-3 weeks based on team preference

### Sprint Ceremonies

1. **Sprint Planning** (1-2 hours)
   - Select Type A specs to develop + Type B specs to implement
   - Estimate both spec effort (human) and implementation effort (agent)
   - Identify potential blockers

2. **Daily Scrum** (15 minutes, async if preferred)
   - Gate status (pending, approved, rejected)
   - Implementation progress (tasks completed, blocked)
   - Deviations from spec (require spec update or implementation fix)

3. **Sprint Review** (1 hour)
   - Demo implemented functionality
   - Showcase developed specs (for stakeholder feedback)
   - Update backlog based on feedback

4. **Retrospective** (1 hour)
   - Spec quality: Were specs precise? Did implementation diverge?
   - Gate health: Did gates detect problems early? Were any skipped?
   - Process calibration: Was SDD proportional to complexity?
   - Team velocity: Trend of effort estimates vs actuals

---

## Definition of Done (with AI-generated code)

A feature is "done" when:

1. All acceptance criteria from spec are met (verifiable by tests)
2. Code adheres to design constraints
3. All commits are atomic (one per task)
4. Spec has been updated if implementation diverged
5. Code review confirmed compliance with spec
6. Tests passing
7. Ready to merge and deploy

---

## Anti-Patterns to Avoid

| Anti-Pattern              | Sign                                          | Fix                                                       |
| ------------------------- | --------------------------------------------- | --------------------------------------------------------- |
| **Over-specification**    | Spec is 3x longer than code                   | Reduce detail, proportional to complexity                 |
| **Zombie Documentation**  | Specs not updated, nobody reads them          | Decide: spec-first (discard) or spec-anchored (maintain)  |
| **Specification Theater** | Specs written but never truly reviewed        | Improve spec quality so review adds value                 |
| **SDD as Control**        | Excessive boundaries, agents have no autonomy | More Always rules, fewer Ask First                        |
| **Markdown Infinity**     | Specs 800+ lines, unreadable                  | Revise templates, choose concise tools                    |
| **Fake Agile**            | User stories are technical instructions       | Ensure stories describe user behavior, not implementation |

---

## Team Directory

| Role                   | Name   | Responsibilities                            |
| ---------------------- | ------ | ------------------------------------------- |
| Product Architect      | [Name] | Approve Gates 1-2, define product direction |
| Product Builder (Lead) | [Name] | Approve Gate 3, lead design decomposition   |
| Product Builder        | [Name] | Review implementations, facilitate waves    |
| Agile Enabler          | [Name] | Facilitate gates, track process health      |

---

## Useful References

- **Spec-Kit Documentation**: https://github.github.io/spec-kit/
- **SDD Guides**: [Link to SDD-SCRUM markdown docs]
- **EARS Notation**: (Structured requirement format)
- **SCRUM Guide**: https://scrumguides.org/

---

**Document Version**: 1.0  
**Last Updated**: YYYY-MM-DD  
**Review Schedule**: Every Sprint Retrospective
