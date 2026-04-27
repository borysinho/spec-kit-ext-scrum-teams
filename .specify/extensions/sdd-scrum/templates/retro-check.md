# Sprint Retrospective

**Sprint**: [Sprint Number]  
**Date**: [Date]  
**Time**: [Start Time - End Time]  
**Duration**: 1 hour  
**Facilitator**: [Agile Enabler Name]

---

## Part 1: Spec Quality Inspection

### How Accurate Were Our Specs This Sprint?

| Spec             | Implementation Divergence           | Cause                           | Lesson                              |
| ---------------- | ----------------------------------- | ------------------------------- | ----------------------------------- |
| [Feature A Spec] | None                                | Clear requirements              | ✅ Specs well-written               |
| [Feature B Spec] | 20% (agent chose better API design) | Spec was vague on API contracts | ⚠️ Specify API contracts explicitly |
| [Feature C Spec] | 5% (styling tweaks)                 | Minor UX refinement             | ✅ Acceptable deviation             |

**Question**: If you saw the spec alone (without code), could you implement it identically?  
**Goal**: > 95% implementation fidelity next sprint

---

### Anti-patterns Detected This Sprint

Did any of these occur?

| Anti-Pattern          | Occurred?  | Severity | Action                                |
| --------------------- | ---------- | -------- | ------------------------------------- |
| Over-specification    | ☐ Yes ☐ No | Medium   | Reduce spec detail by 20% next sprint |
| Zombie documentation  | ☐ Yes ☐ No | —        | N/A (specs were maintained)           |
| Specification theater | ☐ Yes ☐ No | High     | Gate reviews too superficial          |
| SDD as control        | ☐ Yes ☐ No | —        | Boundaries working well               |
| Markdown infinity     | ☐ Yes ☐ No | Low      | One spec was 800+ lines, simplify     |
| Fake agile            | ☐ Yes ☐ No | —        | User stories were clear               |

---

## Part 2: Gate Effectiveness

### Did Gates Detect Problems Early?

| Gate                      | Feedthrough Rate         | Approval Quality                          | SLA Met?                          |
| ------------------------- | ------------------------ | ----------------------------------------- | --------------------------------- |
| **Gate 1** (Requirements) | ✅ 100% specs approved   | Good (caught 1 missing requirement)       | ✅ 8/10 on time                   |
| **Gate 2** (Design)       | ✅ 100% specs approved   | Excellent (caught architectural conflict) | ⚠️ 6/10 on time                   |
| **Gate 3** (Tasks)        | ✅ 100% specs approved   | Good (caught task dependency issue)       | ✅ 10/10 on time                  |
| **Final Review**          | ✅ 95% approved 1st time | Excellent (caught perf issue)             | ⚠️ 3-day turnaround vs 4-h target |

**Questions**:

- Did gates prevent bad code from reaching implementation? [Y/N]
- Were gate SLAs reasonable? Any gates too slow/fast?
- Did any gate feel like "rubber stamp" vs real review?

---

### Gate Feedback

| Role                  | Feedback                                                                               |
| --------------------- | -------------------------------------------------------------------------------------- |
| **Product Architect** | Gate 1-2 reviews taking too long (3+ hours prep). Can we template these better?        |
| **Product Builders**  | Gate 3 sometimes has too much detail. Specs should focus on "what", not "how to code". |
| **Agile Enabler**     | Gate 2 is the bottleneck. Consider parallel reviews (PA + PB simultaneously)?          |

---

## Part 3: Process Calibration

### Was SDD Intensity Proportional to Complexity?

| Feature     | Complexity               | SDD Phases   | Effort vs Value | Calibration                      |
| ----------- | ------------------------ | ------------ | --------------- | -------------------------------- |
| [Feature A] | Low (simple form)        | All 4 phases | ✅ Proportional | Good                             |
| [Feature B] | Medium (API integration) | All 4 phases | ✅ Proportional | Good                             |
| [Feature C] | High (complex algorithm) | All 4 phases | ⚠️ Over-spec    | Consider smaller phase 1-2 scope |

**Learning**: For low-complexity changes, consider skipping Phase 2 (design) if requirements are simple enough.

---

### Sprint Rhythm Feedback

| Ceremony            | Duration | Value    | Frequency    | Adjustment?                        |
| ------------------- | -------- | -------- | ------------ | ---------------------------------- |
| **Sprint Planning** | 90 min   | ⭐⭐⭐⭐ | Every sprint | ✅ Keep as-is                      |
| **Daily Standup**   | 15 min   | ⭐⭐⭐   | Every day    | 🔄 Consider 2-3x/week (async form) |
| **Sprint Review**   | 60 min   | ⭐⭐⭐⭐ | Every sprint | ✅ Keep as-is                      |
| **Retrospective**   | 60 min   | ⭐⭐⭐   | Every sprint | ✅ Keep as-is                      |

---

## Part 4: Team Velocity & Capacity

### Did We Hit Our Sprint Forecast?

| Forecast                  | Actual        | Status        |
| ------------------------- | ------------- | ------------- | ----------------- |
| **Type A Specs**          | 2 to develop  | 2 completed   | ✅ On track       |
| **Type B Implementation** | 2 to complete | 1.5 completed | ⚠️ 75% of target  |
| **Total Effort**          | [X] hours     | [Y] hours     | Utilization: [Z%] |

**Why short?**

- Gate 2 review took longer than expected (+5 hours)
- Code review for Feature B uncovered edge cases (rework needed)
- One team member out sick half sprint

---

### Velocity Trend

```
Sprint 1: [Velocity]
Sprint 2: [Velocity]
Sprint 3: [Velocity] ← This Sprint

Trend: 📈 Increasing / 📉 Decreasing / ➡️ Stable
```

---

## Part 5: Team Autonomy & Boundaries

### Did Boundaries System Work?

| Decision Type   | Rule      | Worked?    | Adjustment                                               |
| --------------- | --------- | ---------- | -------------------------------------------------------- |
| Variable naming | Always    | ✅ Yes     | Keep                                                     |
| API design      | Ask First | ⚠️ Partial | Agent too cautious, 30% of decisions asked unnecessarily |
| Security checks | Never     | ✅ Yes     | Keep strict                                              |

**Action**: Convert 50% of API design decisions → "Always" (give agents more autonomy for routine API patterns).

---

## Part 6: Agent Orchestration

### How Well Did We Orchestrate Agents?

| Aspect                     | Rating   | Feedback                                                        |
| -------------------------- | -------- | --------------------------------------------------------------- |
| Task clarity (prompts)     | ⭐⭐⭐⭐ | Clear enough, agents completed 95% on first try                 |
| Parallelization (waves)    | ⭐⭐⭐   | Wave organization could be tighter, some serialization happened |
| Code review turnaround     | ⭐⭐     | Bottleneck, took 3+ days vs 4h SLA                              |
| Integration between agents | ⭐⭐⭐⭐ | Good, minimal conflicts                                         |

---

## Part 7: Wins & Improvements

### What Went Well?

✅ [Achievement 1]  
✅ [Achievement 2]  
✅ [Achievement 3]

**Celebrate**: [Team effort recognition]

---

### What Could Be Better?

1. **Gate Review Turnaround**: Currently 24-48h, target <4h
   - **Action**: Schedule gate reviews same day specs submitted
   - **Owner**: [Agile Enabler]
   - **Timeline**: Next sprint

2. **Spec Detail Level**: Specs sometimes too verbose (800+ lines)
   - **Action**: Use template with mandatory "one-pager summary" at top
   - **Owner**: [Product Architect]
   - **Timeline**: Next sprint

3. **Code Review Bottleneck**: One reviewer slowing down Phase 4
   - **Action**: Add second code reviewer, pair programming for complex features
   - **Owner**: [Tech Lead]
   - **Timeline**: Next sprint

---

### Process Improvements for Next Sprint

| Improvement           | Owner | Target Sprint | Success Metric         |
| --------------------- | ----- | ------------- | ---------------------- |
| Gate SLA < 4h         | AE    | Sprint 4      | 80% on-time reviews    |
| Reduce spec size      | PA    | Sprint 4      | Avg spec 300-400 lines |
| Parallel gate reviews | AE    | Sprint 4      | Gate 1-2 on same day   |
| More parallelization  | PB    | Sprint 4      | 3+ waves per feature   |

---

## Part 8: Training & Skills

### Did We Learn Something?

| Topic              | Learning                                         | Apply Next?               |
| ------------------ | ------------------------------------------------ | ------------------------- |
| Atomic task design | Tasks 1-3 files worked well for parallelization  | ✅ Keep pattern           |
| EARS notation      | Clearer requirements than free-form user stories | ✅ Mandate for all Type A |
| Wave organization  | Discovered 3 waves = optimal parallelization     | ✅ Use as template        |

---

## Part 9: Celebration & Mood

### Team Satisfaction (Pulse Check)

- **Sprint Enjoyment**: 1 ☐ 2 ☐ 3 ☐ 4 ☐ 5 ☐ (Comments: [What made it good/bad?])
- **Confidence in Process**: 1 ☐ 2 ☐ 3 ☐ 4 ☐ 5 ☐
- **Support from Leadership**: 1 ☐ 2 ☐ 3 ☐ 4 ☐ 5 ☐

---

## Part 10: Action Items for Next Sprint

| Action                            | Owner     | Due            | Success Criteria             |
| --------------------------------- | --------- | -------------- | ---------------------------- |
| Implement gate SLA acceleration   | AE        | Sprint 4 start | <4h average                  |
| Create spec template with summary | PA        | Sprint 4 start | Used for all specs           |
| Hire/train second code reviewer   | Tech Lead | Sprint 5       | Code review < 4h             |
| Document 5 wave patterns          | PB        | Sprint 4 start | Reusable for future features |

---

## Retrospective Health Check

- [ ] Team participated openly
- [ ] Blame-free discussion (focused on systems, not people)
- [ ] Specific, actionable improvements identified
- [ ] Owners assigned to action items
- [ ] Feasible timeline for changes

---

**Facilitator**: [Agile Enabler]  
**Date**: [Date]  
**Next Sprint**: [Sprint Number + Date]  
**Follow-up**: [Action tracking via JIRA/GitHub/Notion]

---

## Meeting Notes

[Free-form discussion notes]

---

**Attendees**:

- [ ] Product Architect
- [ ] Product Builder(s)
- [ ] Agile Enabler
- [ ] (Optional) Technical Lead
- [ ] (Optional) Stakeholder observer
