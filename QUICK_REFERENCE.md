# SDD-SCRUM Quick Reference Card

## 🚀 5-Minute Overview

### The Problem

- **"Vibe coding"** = specs too vague, code doesn't match intent, 40% defects
- **Waterfall bad** = 3-month wait for specs, rigid, no feedback
- **SDD solves it** = Specs → Gates → Code, 4 approvals, 2-week feedback loops

### The Solution: 4 Phases + 4 Gates

```
PHASE 1 (Requirements) --[Gate 1]--> PHASE 2 (Design) --[Gate 2]-->
PHASE 3 (Tasks) --[Gate 3]--> PHASE 4 (Implementation) --[Final Review]-->
Done ✅ (Code matches spec 92%+)
```

---

## 🎮 7 Commands at a Glance

| Command                | When                     | Example                                                        |
| ---------------------- | ------------------------ | -------------------------------------------------------------- |
| **constitution-scrum** | Day 1: setup team        | `speckit constitution-scrum init`                              |
| **gates**              | After each phase         | `speckit gates approve Feature-A --gate-2`                     |
| **backlog**            | Sprint planning          | `speckit backlog status` / `backlog classify Feature-B Type-A` |
| **boundaries**         | Define autonomy          | `speckit boundaries define "AI can implement" Always`          |
| **waves**              | After task decomposition | `speckit waves plan Feature-A`                                 |
| **sprint-sync**        | Run ceremonies           | `speckit sprint-sync sprint-planning`                          |
| **anti-pattern-check** | During retro             | `speckit anti-pattern-check scan`                              |

---

## 📋 Dual Backlog (Type A vs Type B)

### Type A: "In Development" (Phases 1-3)

- Requirements → Gate 1 ✅ → Design → Gate 2 ✅ → Tasks → Gate 3 ✅
- Not ready for code yet
- Example: Feature-A (Phase 2, waiting on Gate 2 approval)

### Type B: "Ready to Implement" (Phase 4)

- All 3 gates passed ✅
- Ready for code
- Example: Feature-X (code starting this sprint)

### Health Metric

```
Goal: 1 Type A in dev : 2 Type B ready

If ratio is:
  1:0 → Pipeline empty! Specs too slow
  1:3 → Pipeline full! Too many ready specs
  1:2 → Just right! ✅
```

---

## 🚪 The 4 Gates

| Gate       | Question                             | Owner             | SLA |
| ---------- | ------------------------------------ | ----------------- | --- |
| **Gate 1** | Are we solving the right problem?    | PA                | 4h  |
| **Gate 2** | Is this viable and coherent?         | PA + PBs          | 4h  |
| **Gate 3** | Will these tasks produce the design? | PBs               | 2h  |
| **Final**  | Does code match spec?                | PBs + code review | 4h  |

**SLA = Time to review**, not time to implement. Default: 4h for small teams.

---

## ⚡ Wave Parallelization (1.5x-1.7x Faster)

### Sequential (Old Way)

```
Person A: Task 1 (2h) → Task 4 (2h)
Person B: Task 2 (2h) → Task 5 (2h)
Person C: Task 3 (2h) → Task 6 (2h)
Total: 6 hours + 6 hours = 12 hours
```

### Wave-Based (New Way)

```
Wave 1 (parallel):   Task 1 + 2 + 3 (2 hours)
Wave 2 (parallel):   Task 4 + 5 + 6 (depends on Wave 1, 2 hours)
Total: 4 hours
Speedup: 3x? No, because Task 4-6 depend on 1-3
Actual speedup: 12h → 5h = 1.6x
```

### How to Use

1. After task decomposition (Phase 3)
2. Run: `speckit waves plan Feature-A`
3. It groups tasks into Wave 1, 2, 3...
4. Organize team: all Wave 1 parallel, then all Wave 2, etc.

---

## 🎯 Team Roles

| Role                  | Abbreviation | Responsibility                                      | Time     |
| --------------------- | ------------ | --------------------------------------------------- | -------- |
| **Product Architect** | PA           | Specs (Phase 1-2) + Gate 1,2 approver               | 30h      |
| **Product Builder**   | PB           | Design (Phase 2) + Tasks (Phase 3) + Code (Phase 4) | 40h each |
| **Agile Enabler**     | AE           | Ceremonies + gates SLA monitor + retrospectives     | 15h      |

**For 2-person team**: Same person can be PA + PB (not ideal) or PA + AE (better).

---

## 📅 Ceremonies (4 per Sprint)

| Ceremony            | When                  | Duration | Who                 | Focus                                  |
| ------------------- | --------------------- | -------- | ------------------- | -------------------------------------- |
| **Sprint Planning** | Monday morning        | 90 min   | Team                | Pick Type A + Type B for this sprint   |
| **Daily Standup**   | Every weekday 9:30 AM | 15 min   | Team                | Status (async template OK, no meeting) |
| **Sprint Review**   | Friday 3 PM           | 60 min   | Team + stakeholders | Demo Type B, show Type A progress      |
| **Retrospective**   | Friday 4 PM           | 60 min   | Team                | What worked? Detect anti-patterns      |

---

## 🚨 6 Anti-Patterns to Watch

| Pattern               | Symptom                                          | Fix                                                     |
| --------------------- | ------------------------------------------------ | ------------------------------------------------------- |
| **Over-spec**         | Spec 600+ lines                                  | Trim to 350 lines, focus on behavior not implementation |
| **Zombie docs**       | Spec not touched 60 days                         | Check if still valid, update or archive                 |
| **Spec theater**      | Gate reviews < 15 min, 100% approval rate        | Require documented feedback per gate                    |
| **SDD as control**    | >50% "Ask First" boundaries                      | Trust team more, convert to "Always"                    |
| **Markdown infinity** | Spec 800+ lines, unreadable                      | Split into 2 specs, max 400 lines each                  |
| **Fake agile**        | User stories are "implement X", not "user can Y" | Rewrite with user perspective                           |

---

## 🎚️ Autonomy Boundaries (Always/Ask/Never)

Define what agents can do without asking:

```yaml
boundaries:
  - action: "Generate documentation from spec"
    level: "Always" # AI can do this anytime

  - action: "Create implementation approach"
    level: "Ask First" # AI asks before starting

  - action: "Change gate approval requirements"
    level: "Never" # AI can't do this

profiles:
  startup: "Max autonomy (most Always)"
  balanced: "Mix of Always/Ask"
  enterprise: "Strict (most Never)"
```

---

## 🔧 Configuration (Copy a Profile)

### For 2 People (1 week sprints)

```bash
cp docs/templates-gallery/startup-2person.yml config.yml
```

→ 1 feature/week, 2h gate SLAs, async standups only

### For 5 People (2 week sprints)

```bash
cp docs/templates-gallery/startup-5person.yml config.yml
```

→ 2-3 features/sprint, 4h gate SLAs, Notion optional

### For Metrics Obsession (2 week sprints)

```bash
cp docs/templates-gallery/metrics-driven.yml config.yml
```

→ Track everything, strict targets, quarterly reviews

---

## 📊 Spec Template (Minimal)

```markdown
# Feature: User Authentication

## Requirement

Users need to log in with email + password.

## Success Criteria

- [ ] Login button displays on homepage
- [ ] Email/password form validates input
- [ ] User redirected to dashboard on success
- [ ] Error message if credentials wrong

## Design Notes

- Use Google OAuth optional
- Password min 8 chars
- Remember login for 30 days

## Implementation Notes

- Use bcrypt for hashing
- Store in PostgreSQL
- Test with 1000 concurrent users
```

---

## ⏱️ Setup Time (First Time)

| Step         | Time        | What                                         |
| ------------ | ----------- | -------------------------------------------- |
| Install      | 2 min       | `speckit install sdd-scrum`                  |
| Initialize   | 5 min       | `speckit constitution-scrum` (answer Q&A)    |
| Configure    | 2 min       | Copy profile to config.yml                   |
| Boundaries   | 5 min       | `speckit boundaries define` (autonomy rules) |
| First sprint | 15 min      | `speckit sprint-planning` (pick specs)       |
| **TOTAL**    | **~30 min** | Ready to code!                               |

---

## 🚀 First Feature Timeline (2 Weeks)

**Sprint 1 (Spec Design)**

- Day 1-2: Write spec (Phase 1 Requirements)
- Day 3: Gate 1 approval (PA says "yes" or "redo")
- Day 4-5: Design phase (Phase 2 Design)
- Day 6: Gate 2 approval (PA + dev review)
- Day 7: Task decomposition (Phase 3 Tasks), Gate 3 approval (devs say "doable")

**Sprint 2 (Implementation)**

- Day 1-5: Implement (Phase 4, wave by wave)
- Day 6: Final review (code vs spec match?)
- Day 7: Done! Feature ships.

**Result**: 92%+ spec fidelity, 40% fewer bugs than "vibe coding"

---

## 📞 Quick Help

**Setup**: See [setup-guide.md](docs/walkthrough/setup-guide.md) (30 min)  
**Commands**: See [COMMANDS.md](docs/COMMANDS.md) (full reference)  
**Example**: See [first-feature.md](docs/walkthrough/first-feature.md) (2-sprint walkthrough)  
**Profiles**: See [templates-gallery](docs/templates-gallery/) (3 configs ready to use)

---

**Got 2 hours? Do [setup-guide.md](docs/walkthrough/setup-guide.md) + [first-feature.md](docs/walkthrough/first-feature.md).**  
**Then ship first feature in 2 weeks. ✅**

---

**SDD-SCRUM v1.0 — Specs Done Right**
