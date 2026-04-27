# Daily Scrum Standup

**Date**: [Date]  
**Sprint**: [Sprint Number]  
**Time**: [Time]  
**Duration**: 15 minutes

---

## Async Mode (If Preferred)

If your team prefers async daily standups, fill this template and post to Slack/Discord:

```
@channel Daily Standup [Date]

✅ Yesterday: [What I completed]
🔄 Today: [What I'll work on]
🚧 Blockers: [Any issues?]
⚠️  Spec Deviations: [Any divergences?]
```

---

## Gate Status Check

### Pending Approvals

| Feature     | Gate   | Owner   | SLA Expires | Action             |
| ----------- | ------ | ------- | ----------- | ------------------ |
| [Feature A] | Gate 1 | PA Name | [Time]      | ⏳ Awaiting review |
| [Feature B] | Gate 2 | PA + PB | [Time]      | ⏳ Awaiting review |
| [Feature C] | Gate 3 | PB Name | [Time]      | ⏳ Awaiting review |

**Escalation**: Any gate SLA at risk? 🚩

---

## Implementation Progress (Type B Specs)

### Current Sprint Implementation

| Feature     | Task | Wave   | % Complete | Status         | Blocker?                 |
| ----------- | ---- | ------ | ---------- | -------------- | ------------------------ |
| [Feature A] | T1   | Wave 1 | 100%       | ✅ Complete    | —                        |
| [Feature A] | T2   | Wave 1 | 75%        | 🔄 In Progress | No                       |
| [Feature A] | T3   | Wave 2 | 0%         | ⏳ Not Started | Waiting for T2           |
| [Feature B] | T4   | Wave 1 | 50%        | 🔄 In Progress | **Code review delay** 🚩 |

**Completion Forecast**: On track? Behind? Ahead?

---

## Spec Deviations (Critical)

Did the agent implementation diverge from spec? This needs immediate attention.

| Feature     | Deviation                               | Reason                               | Decision                               |
| ----------- | --------------------------------------- | ------------------------------------ | -------------------------------------- |
| [Feature A] | API response format different from spec | Agent chose more efficient format    | ✅ Update spec to match implementation |
| [Feature B] | File structure different from design    | Agent identified better organization | ⏳ Discuss with PA before accepting    |

**Action Items**:

- [ ] Update spec if deviation is improvement (with PA approval)
- [ ] Fix implementation if deviation is error (revert agent changes)
- [ ] Document decision in retro

---

## Blocker Resolution

Are any Type B implementation tasks blocked?

| Task | Blocker                             | Assigned To | Status                     |
| ---- | ----------------------------------- | ----------- | -------------------------- |
| T4   | Waiting for T2 completion           | [Agent B]   | ⏳ Unblock T2 today        |
| T6   | Code review feedback unclear        | [PB Name]   | 🔄 Clarify by 2pm          |
| T7   | Dependency library version conflict | [Tech Lead] | ⏳ Resolve in next 2 hours |

**Resolution**: Commit to unblocking by [Time]

---

## Spec Development Status (Type A)

### Phase 1: Requirements

| Feature     | Phase   | Gate 1     | Assigned  | Status      | Next Step         |
| ----------- | ------- | ---------- | --------- | ----------- | ----------------- |
| [Feature X] | Phase 1 | ⏳ Pending | [PA Name] | 80% written | Submit for Gate 1 |
| [Feature Y] | Phase 1 | —          | [PA Name] | Not started | Start this sprint |

---

### Phase 2: Design

| Feature     | Phase   | Gate 1 | Gate 2     | Assigned | Status              | Next Step       |
| ----------- | ------- | ------ | ---------- | -------- | ------------------- | --------------- |
| [Feature Z] | Phase 2 | ✅     | ⏳ Pending | [PA+PB]  | Design review ready | Gate 2 approval |

---

### Phase 3: Tasks

| Feature     | Phase   | Gate 2 | Gate 3     | Assigned  | Status                         | Next Step       |
| ----------- | ------- | ------ | ---------- | --------- | ------------------------------ | --------------- |
| [Feature W] | Phase 3 | ✅     | ⏳ Pending | [PB Name] | Tasks drafted, waves organized | Gate 3 approval |

---

## Team Energy & Morale

Quick pulse check:

- **Productivity**: 1 ☐ 2 ☐ 3 ☐ 4 ☐ 5 ☐
- **Morale**: 1 ☐ 2 ☐ 3 ☐ 4 ☐ 5 ☐
- **Process Health**: 1 ☐ 2 ☐ 3 ☐ 4 ☐ 5 ☐

**Notes**: [Any concerns?]

---

## Action Items from Daily

| Action                               | Owner           | Due        |
| ------------------------------------ | --------------- | ---------- |
| Unblock T4 code review               | [PB]            | Today 2pm  |
| Schedule Gate 1 review for Feature X | [Agile Enabler] | Today 10am |
| Clarify spec deviation for Feature B | [PA]            | Today 3pm  |

---

## Tomorrow's Plan

**Type B Implementation**: Continue Wave 1/2 tasks  
**Type A Spec Development**: Complete Gate 1 review, start Phase 2 design  
**Meetings Scheduled**: [Gate review at X time, any others?]

---

## Attendees

- [ ] Product Architect
- [ ] Product Builder(s)
- [ ] Agile Enabler
- [ ] (Optional) Stakeholder observer

---

**Facilitator**: [Agile Enabler Name]  
**Time**: [Duration, e.g., 15 minutes]  
**Next Standup**: [Tomorrow, same time]

---

**Notes from Discussion**:

[Free-form notes from standup]

---

**Follow-up**:

- [ ] Post action items to project board
- [ ] Update backlog status in Notion (if using)
- [ ] Escalate blockers if not resolved by EOD
