# Dual Backlog Tracking

**Project**: [Project Name]  
**Sprint**: [Sprint Number] ([Start Date] - [End Date])  
**Last Updated**: [Date]

---

## Type A: Specs to Create (Discovery → Implementation)

These are new specs currently in development through SDD phases 1-3.  
Once all gates (1-3) are approved, they move to Type B.

| ID  | Feature        | Status  | Phase | Gate 1 | Gate 2 | Gate 3 | Assignee  | Sprint |
| --- | -------------- | ------- | ----- | ------ | ------ | ------ | --------- | ------ |
| A1  | [Feature Name] | [Phase] | 1     | ⏳     | —      | —      | [PA Name] | S1     |
| A2  | [Feature Name] | [Phase] | 2     | ✅     | ⏳     | —      | [PA/PB]   | S1     |
| A3  | [Feature Name] | [Phase] | 2     | ✅     | ✅     | ⏳     | [PB Name] | S1     |

**Status Legend**:

- `Phase 1` = Requirements (Gate 1 pending)
- `Phase 2` = Design (Gate 2 pending)
- `Phase 3` = Tasks (Gate 3 pending)
- `Ready` = All gates approved, waiting implementation

**Gate Status**:

- ⏳ = Pending
- ✅ = Approved
- ❌ = Rejected (iterate)
- — = Not yet reached

---

## Type B: Specs Approved Ready (Implementation)

These are specs that have passed all gates (1-3) and are approved for Phase 4.  
Implementation can begin immediately.

| ID  | Feature        | Gate 1 | Gate 2 | Gate 3 | Waves | % Complete | Review Status | Sprint |
| --- | -------------- | ------ | ------ | ------ | ----- | ---------- | ------------- | ------ |
| B1  | [Feature Name] | ✅     | ✅     | ✅     | 3     | 33%        | In Progress   | S1     |
| B2  | [Feature Name] | ✅     | ✅     | ✅     | 2     | 100%       | ✅ Approved   | S1     |
| B3  | [Feature Name] | ✅     | ✅     | ✅     | 1     | 0%         | Not Started   | S1     |

**Wave Count**: Number of parallel execution waves for tasks (see `waves.md`)

---

## Sprint Metrics

### Dual Estimation

| Metric                    | Definition                                                | Effort  |
| ------------------------- | --------------------------------------------------------- | ------- |
| **Spec Effort**           | Human hours to create/refine spec (phases 1-3)            | [Hours] |
| **Implementation Effort** | Agent hours for implementation (phase 4, mostly parallel) | [Hours] |
| **Review Effort**         | Gate + code review hours                                  | [Hours] |
| **Total Sprint Effort**   | Spec + Implementation + Review                            | [Hours] |

**Capacity Planning**:

- Assume 1-2 specs Type A can be developed per sprint (depending on complexity)
- Assume 2-4 specs Type B can be implemented per sprint (depending on team size)

### Backlog Health

- **Type A Count**: [Number] specs in development (track saturation)
- **Type B Count**: [Number] specs ready to implement
- **Ratio A:B**: Should be roughly 1:2 to 1:3 (always have approved work queued)

---

## Sync Points (Type A → Type B)

A spec transitions from Type A to Type B when:

✅ Gate 1 Approved (Requirements signed off)  
✅ Gate 2 Approved (Design validated)  
✅ Gate 3 Approved (Tasks decomposed and ordered)

**Transition Action**: Add to Type B table, assign to sprint, wait for implementation slot.

---

## Backlog Grooming Actions

### During Sprint Planning

- [ ] Review Type A specs in progress
- [ ] Check for Type A specs ready to transition to Type B
- [ ] Select Type B specs to implement this sprint
- [ ] Create new Type A specs for next sprint (if capacity)

### During Daily Scrum

- [ ] Any Type A specs blocked (gate approval delayed)?
- [ ] Any Type B specs blocked (implementation issue)?
- [ ] Update % Complete for Type B (implementation progress)

### During Sprint Review

- [ ] Celebrate Type B specs that completed implementation
- [ ] Showcase Type A specs developed (stakeholder feedback)
- [ ] Adjust prioritization based on feedback

---

## Notion Integration (Optional)

If using Notion backlog:

- **Notion Property**: `Backlog Type` (select: Type A, Type B)
- **Notion Property**: `SDD Phase` (select: Phase 1, 2, 3, 4)
- **Notion Property**: `Gates Approved` (multi-select: Gate 1, Gate 2, Gate 3, Review)
- **Sync**: Run `/speckit.backlog` to sync this table from Notion

---

## Notes & Action Items

- [Action] [Owner] [Due Date]
- [Action] [Owner] [Due Date]

---

**Last Sync**: [Timestamp]  
**Synced From**: [GitHub Backlog / Notion Database / Manual]
