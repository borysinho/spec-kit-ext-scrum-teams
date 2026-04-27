# SDD-SCRUM Extension for Spec-Kit

**Spec-Driven Development adapted for small SCRUM teams (2-5 people)**

Integrate Spec-Driven Development with SCRUM ceremonies, approval gates, and AI agent orchestration. Perfect for small teams wanting structured development without heavyweight process overhead.

## 🎯 What This Does

This extension adds **7 commands + 4 SCRUM ceremonies** integrated with SDD phases:

| Command              | Purpose                                                         | SCRUM Ceremony     |
| -------------------- | --------------------------------------------------------------- | ------------------ |
| `constitution-scrum` | Setup team roles + gates + configuration                        | -                  |
| `gates`              | Manage 4 approval gates (1-3 + Final Review)                    | Sprint Planning    |
| `backlog`            | Track dual backlog (Type A specs in dev, Type B approved ready) | Product Refinement |
| `boundaries`         | Define autonomy rules (Always / Ask First / Never)              | -                  |
| `waves`              | Organize tasks into parallel execution waves                    | Sprint Planning    |
| `sprint-sync`        | Run all 4 SCRUM ceremonies (planning, daily, review, retro)     | ✅ All 4           |
| `anti-pattern-check` | Detect 6 SDD anti-patterns (over-spec, zombie docs, etc.)       | Retrospective      |

## 🚀 Quick Start

### 1. Install the Extension

```bash
specify extension add sdd-scrum
```

### 2. Initialize Your Project

```bash
specify constitution-scrum
```

This will:

- Ask for team names + roles (PA, PB, AE)
- Create `constitution-scrum.md` (team setup)
- Create `gates-registry.json` (gate tracking)
- Create `config.yml` (customize for your team)

### 3. Define Boundaries (Autonomy Rules)

```bash
specify boundaries init
```

Choose a profile:

- **Startup**: Trust agents more (30 Always, 15 Ask First, 5 Never)
- **Balanced**: Mix oversight with autonomy
- **Enterprise**: Strict control (10 Always, 25 Ask First, 10 Never)

### 4. Start Your Sprint

```bash
specify sprint-sync sprint-planning
```

Select:

- **Type A specs**: New specifications to develop this sprint
- **Type B specs**: Approved specs ready to implement

### 5. During Development

**Daily Standup** (async template):

```bash
specify sprint-sync daily-check
```

**Manage Gates** (when specs ready for approval):

```bash
specify gates approve <feature> <gate_number>
```

### 6. End of Sprint

**Sprint Review**:

```bash
specify sprint-sync sprint-review
```

**Retrospective** (includes anti-pattern detection):

```bash
specify sprint-sync retro-check
```

## 📋 Dual Backlog Explained

Two types of specs tracked in parallel:

```
Type A (Specs to Develop)              Type B (Approved Ready)
├─ Feature-A (Phase 1) → Gate 1        ├─ Feature-X ✅ All gates
├─ Feature-B (Phase 2) → Gate 2        ├─ Feature-Y ✅ All gates
├─ Feature-C (Phase 3) → Gate 3        └─ Feature-Z ✅ All gates
└─ Feature-D (Phase 1) → Gate 1
```

**Transition Rule**: Type A → Type B when all 3 gates approved.

Manage your backlog:

```bash
specify backlog status          # Show overview
specify backlog classify        # Classify items
specify backlog transition      # Move from Type A → Type B
specify backlog sprint-select   # Pick items for sprint
```

## 🔐 Gate Approval System

4 sequential gates ensure quality:

| Gate         | Owners                | Question                             | SLA |
| ------------ | --------------------- | ------------------------------------ | --- |
| Gate 1       | Product Architect     | Are we solving the right problem?    | 4h  |
| Gate 2       | PA + Product Builders | Is this viable and coherent?         | 4h  |
| Gate 3       | Product Builders      | Will these tasks produce the design? | 2h  |
| Final Review | PB + Code Review      | Does code match spec?                | 4h  |

Small team SLAs are **aggressive** (4h not 24h) to maintain momentum.

View and manage gates:

```bash
specify gates list                           # Show pending gates
specify gates approve <feature> <gate_num>   # Approve (blocks → moves forward)
specify gates reject <feature> <gate_num>    # Reject (feedback + re-submit)
specify gates sla-report                     # Check compliance
```

## 🌊 Wave Planning

Organize tasks for parallel execution:

```bash
specify waves plan           # Generate wave structure
specify waves optimize       # Find parallelization opportunities
specify waves assign <wave>  # Assign agents to tasks
specify waves timeline       # View execution timeline
```

Example wave plan (6 hours sequential → 4 hours parallel = 1.5x faster):

```
Wave 1 (Independent)  → 3 agents simultaneously → 1 hour
Wave 2 (Depends W1)   → 2 agents simultaneously → 2 hours
Wave 3 (Depends W2)   → 1 agent (blocking)     → 1 hour
Total: 4 hours (parallel) vs 6 hours (sequential)
```

## 🤖 Autonomy Boundaries

Define rules for agent decision-making:

- **Always**: Full autonomy (e.g., variable naming, formatting)
- **Ask First**: Propose + approval (e.g., algorithm selection, API design)
- **Never**: Prohibited (e.g., database schema, authentication, encryption)

Start with a profile:

```bash
specify boundaries init          # Choose startup/balanced/enterprise
specify boundaries profile       # View current profile
specify boundaries audit         # Check effectiveness
```

**Anti-Pattern Alert**: If > 50% of rules are Ask First or Never, you're over-controlling.

## 🧪 Anti-Pattern Detection

Automatically detect 6 SDD anti-patterns:

```bash
specify anti-pattern-check scan           # Scan all artifacts
specify anti-pattern-check deep-dive <pattern>  # Analyze specific issue
specify anti-pattern-check report         # Generate detailed report
```

**Patterns detected**:

1. **Over-specification**: Specs 3-10x too detailed (~800+ lines)
2. **Zombie documentation**: Specs never read after creation
3. **Specification theater**: Gate reviews superficial, always approve
4. **SDD as control**: Excessive boundaries, agents constantly blocked
5. **Markdown infinity**: Specs overwhelmingly long and hard to parse
6. **Fake agile**: User stories written as technical instructions

Fix recommendations are automatically generated.

## 🎪 SCRUM Ceremonies (Adapted for SDD)

All 4 ceremonies integrated with spec artifacts:

### Sprint Planning (2 hours)

```bash
specify sprint-sync sprint-planning
```

- Select **Type A specs** to develop this sprint
- Select **Type B specs** to implement
- Dual estimation (human hours for design, agent hours for implementation)
- Capacity check (ensure team can deliver)

### Daily Standup (15 min, async template)

```bash
specify sprint-sync daily-check
```

- Gate status check (which approvals pending)
- Implementation progress (by wave)
- Blocker escalation
- Optional: Async Slack template instead of meetings

### Sprint Review (1 hour)

```bash
specify sprint-sync sprint-review
```

- **Demo Type B** (working features)
- **Showcase Type A** (developed specs for stakeholder feedback)
- Backlog refinement (priority updates)
- Metrics review

### Retrospective (1 hour)

```bash
specify sprint-sync retro-check
```

- Spec quality inspection (implementation fidelity)
- Gate effectiveness evaluation (did gates catch issues?)
- Anti-pattern detection (auto-run)
- Process calibration (SDD was proportional?)
- Action items for next sprint

## 📊 Bilingual Support

All templates, prompts, and documentation available in:

- **English** (en.yml, EXTENSION.yaml)
- **Spanish** (es.yml, preset-spanish)

Set language in `config.yml`:

```yaml
locale:
  default: "en" # or "es"
  ui_language: "en"
  documentation_language: "en"
```

## 🔗 Notion Integration (Optional)

Sync your backlog with Notion database:

```bash
specify backlog sync-notion
```

Setup:

1. Create a Notion database with these columns: Title, Phase, Gates Passed, Complexity, Assigned To
2. Get your database URL + API token
3. Fill in `config.yml` → `notion.database_url` + `notion.api_key`

Sync:

- ✅ Bidirectional (local ↔ Notion)
- ✅ Auto-sync every 30 min (configurable)
- ✅ Gate approvals update Notion comments
- ✅ Phase changes tracked

## 📁 Project Structure

```
.specify/
├── extensions/
│   └── sdd-scrum/
│       ├── EXTENSION.yaml               # Extension manifest
│       ├── config.yml                   # Team configuration (EDIT THIS)
│       ├── commands/                    # 7 command prompts
│       ├── templates/                   # 11 SDD-SCRUM templates
│       ├── schema/                      # gates-registry JSON schema
│       ├── locale/                      # Bilingual (en.yml, es.yml)
│       ├── hooks/                       # Event handlers
│       └── integrations/notion/         # Optional Notion sync
└── presets/
    └── sdd-scrum-spanish/               # Spanish preset
```

## ⚙️ Configuration

Edit `.specify/extensions/sdd-scrum/config.yml` to customize:

- **Team roster** (names, roles, timezone)
- **Sprint duration** (1-3 weeks)
- **Gate SLAs** (approval time limits)
- **Ceremony schedule** (times + formats)
- **Backlog targets** (Type A:B ratio, min specs ready)
- **Notion integration** (enable/disable + API tokens)
- **Anti-pattern thresholds** (detection sensitivity)

## 📚 Commands Reference

See [COMMANDS.md](COMMANDS.md) for detailed help on each command.

## 🚨 Common Issues

**Q: Can I use this with 2 people?**
A: Yes! Roles can overlap (one person = PA + PB). Adjust `config.yml` → `team.size: 2`.

**Q: How do I make SLAs less aggressive?**
A: Edit `config.yml` → `gates.gate_1_sla_hours: 24` (change 4 → 24).

**Q: My team doesn't use Notion, is that OK?**
A: Yes, Notion is optional. Works with manual backlog management or GitHub Issues.

**Q: How do I know if SDD is working?**
A: Run `/speckit.anti-pattern-check` after each sprint. Check gate SLA compliance and spec fidelity metrics.

**Q: My specs are getting too long (800+ lines).**
A: Anti-pattern detected! Run `specify anti-pattern-check deep-dive over-specification` for fix suggestions.

## 📖 Next Steps

1. **Setup**: `specify constitution-scrum`
2. **Customize**: Edit `config.yml` for your team
3. **Learn**: Read [INSTALLATION.md](INSTALLATION.md) for step-by-step setup
4. **Walkthrough**: Follow [First Feature](docs/walkthrough/first-feature.md) example
5. **Advanced**: Check [Templates Gallery](docs/templates-gallery/) for different team profiles

## 🤝 Contributing

This extension is part of the Spec-Kit community. Submit issues + PRs at [spec-kit/sdd-scrum](https://github.com/speckit/sdd-scrum).

## 📄 License

MIT License. Use freely in personal + commercial projects.

---

**Questions?** See [FAQ.md](FAQ.md) or start a discussion in Spec-Kit community.
