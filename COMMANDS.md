# SDD-SCRUM Commands Reference

Complete documentation for all 7 commands available in the SDD-SCRUM extension.

## Table of Contents

1. [constitution-scrum](#constitution-scrum)
2. [gates](#gates)
3. [backlog](#backlog)
4. [boundaries](#boundaries)
5. [waves](#waves)
6. [sprint-sync](#sprint-sync)
7. [anti-pattern-check](#anti-pattern-check)

---

## constitution-scrum

**Setup team roles, approval gates, and initial configuration**

### Usage

```bash
specify constitution-scrum
```

### What It Does

1. Extends project constitution with SCRUM roles mapped to SDD phases
2. Creates gates-registry.json (gate tracking state)
3. Generates team directory with role assignments
4. Creates config.yml (customize for your team)

### Interactive Prompts

```
? Project Name: My SDD-SCRUM Project
? Team Size: 3
? Sprint Duration (weeks): 2
? Product Architect Name: Alice
? Product Builders (comma-separated): Bob, Carol
? Agile Enabler Name: David
? Enable Notion Integration: [Y/N]
```

### Output Files

- `constitution-scrum.md` - Extended team charter
- `gates-registry.json` - Gate tracking (initialized)
- `config.yml` - Configuration template (customize this!)
- `TEAM_DIRECTORY.md` - Team roster (auto-generated)

### Example

```bash
$ specify constitution-scrum
✅ Constitution created: constitution-scrum.md
✅ Gates registry initialized
✅ Team directory created
✅ Configuration template ready

Next: Edit config.yml and run: specify boundaries init
```

---

## gates

**Manage 4 approval gates (requirements → design → tasks → implementation)**

### Usage

```bash
specify gates <command> [options]
```

### Subcommands

### `gates list`

Show all pending gates and their status

```bash
specify gates list
```

Output:

```
Gate 1: Requirements Approval
  Feature: Feature-A
  Owner: Alice (PA)
  SLA: 4 hours (expires in 2 hours)
  Status: Pending
  Submitted: 2 hours ago

Gate 2: Design Approval
  Feature: Feature-B
  Owner: Alice + Bob (PA + PB1)
  SLA: 4 hours (OVERDUE by 1 hour) 🚨
  Status: Pending
  ...
```

### `gates approve <feature> <gate_number>`

Approve a gate (moves feature to next phase)

```bash
specify gates approve feature-a 1
```

Prompts:

```
? Approver Name: Alice
? Approval Comments: Requirements are clear and complete
? Any Conditions or Notes: [optional]
```

Result:

```
✅ Gate 1 approved for Feature-A
   Approver: Alice
   Date: 2024-01-15 10:30 AM
   Feature moves to Phase 2 (Design)
```

### `gates reject <feature> <gate_number>`

Reject a gate and send back for revision

```bash
specify gates reject feature-a 1
```

Prompts:

```
? Rejection Reason: Missing user story for admin use case
? Action Required: Add admin user stories to spec
? Revised Submission Due: [date/time]
```

Result:

```
❌ Gate 1 rejected for Feature-A
   Reason: Missing admin use cases
   Feature returns to Phase 1
   Creator notified for revision
```

### `gates sla-report`

Show gate approval time compliance

```bash
specify gates sla-report
```

Output:

```
Gate SLA Compliance Report

Gate 1 (Requirements):
  ✅ 8/8 on-time (100%)
  Average review time: 2.5 hours

Gate 2 (Design):
  ⚠️ 6/8 on-time (75%)
  Average review time: 5.5 hours
  Overdue now: 1 feature (overdue 1h)

Gate 3 (Tasks):
  ✅ 8/8 on-time (100%)
  Average review time: 1.5 hours

Final Review:
  ⚠️ 5/8 on-time (62%)
  Average review time: 8 hours
  Bottleneck detected 🚨
```

### `gates config`

Update gate SLAs and owners

```bash
specify gates config
```

Interactive menu:

```
? Update Gate 1 SLA? (current: 4h) [Y/N] Y
  New SLA: 3 hours
? Update Gate 2 Owner? (current: PA + PB1) [Y/N] Y
  New Owner: PA + PB2 (parallel review)
? Notion integration? [Y/N] Y
  Sync gates to Notion backlog
```

---

## backlog

**Track dual backlog: Type A (specs in development) + Type B (approved ready)**

### Usage

```bash
specify backlog <command> [options]
```

### Subcommands

### `backlog status`

Show complete backlog overview

```bash
specify backlog status
```

Output:

```
SDD-SCRUM Dual Backlog Status

Type A (Specs to Create):
  └─ 4 specs in development
      Feature-A: Phase 1 (40% complete, Gate 1 pending)
      Feature-B: Phase 2 (80% complete, Gate 2 pending)
      Feature-C: Phase 3 (ready for Gate 3)
      Feature-D: Phase 1 (just started)

Type B (Approved Ready):
  └─ 3 specs ready to implement
      Feature-X: ✅ Gates 1-3 approved (waiting Sprint slot)
      Feature-Y: ✅ Gates 1-3 approved (waiting Sprint slot)
      Feature-Z: ✅ Gates 1-3 approved (50% implemented this sprint)

Backlog Health:
  Type A→B Ratio: 4:3 (good, slightly saturated)
  Recommendation: Finish at least 1 Type A → Type B to rebalance
```

### `backlog classify <feature>`

Classify or reclassify a backlog item

```bash
specify backlog classify feature-a
```

Prompts:

```
? Current Phase: [1 / 2 / 3 / Approved]
? Gates Approved: [Y/N for each]
? Type: [A - Specs to Create / B - Approved Ready]
```

Result:

```
✅ Feature-A classified as Type A, Phase 1
   Will transition to Type B when all gates approved
```

### `backlog transition <feature>`

Move spec from Type A → Type B (when all gates passed)

```bash
specify backlog transition feature-b
```

Checks:

```
Transitioning Feature-B: Phase 3 → Type B Ready

Requirements:
  ✅ Gate 1: Approved by Alice
  ✅ Gate 2: Approved by Alice + Bob
  ✅ Gate 3: Approved by Bob

✅ Feature-B transitioned to Type B
   Ready for immediate implementation
   Added to Type B ready pool
```

### `backlog sprint-select`

Select items for upcoming sprint

```bash
specify backlog sprint-select sprint-4
```

Interactive selection:

```
Type A Candidates (new specs to develop):
  ☐ Feature-D (Low complexity, 12 PA hours)
  ☐ Feature-E (High complexity, 20 PA hours)
  ☐ Feature-F (Medium complexity, 8 PA hours)

Type B Candidates (ready to implement):
  ☐ Feature-X (Low, 1 wave, 4 agent hours)
  ☐ Feature-Y (Medium, 2 waves, 8 agent hours)
  ☐ Feature-Z (High, 3 waves, 16 agent hours)

? Select Type A: [D, F]
? Select Type B: [X, Y]
```

Result:

```
✅ Sprint 4 backlog selected
   Type A: 2 specs to develop (20 PA hours)
   Type B: 2 specs to implement (12 agent hours + 4 PB review)
   Capacity: ✅ Realistic and achievable
```

### `backlog sync-notion`

Sync dual backlog with Notion database

```bash
specify backlog sync-notion
```

Prompts (if not configured):

```
? Notion Database URL: [Paste URL]
? Notion API Key: [Paste token]
```

Process:

```
Syncing...
  → Fetching Type A specs from Notion
  → Classifying by phase + gates
  → Updating Type B ready pool
  → Syncing gate approvals back to Notion comments

✅ Notion sync complete
   Type A fetched: 6 specs
   Type B fetched: 3 specs
   Conflicts resolved: 0
```

### `backlog health-check`

Analyze backlog health and find bottlenecks

```bash
specify backlog health-check
```

Output:

```
Backlog Health Analysis

✅ Type A→B Ratio: 4:3 (healthy, 1.3:1)
  Target: 1:2 to 1:3 (maintain approved queue)
  Status: Slightly high on Type A (OK)

⚠️ Type B Bottleneck: Only 3 specs ready, need 5+ for sprint
  Recommendation: Accelerate Phase 3 approval for Feature-C, Feature-D

✅ Gate SLA: Most gates < 4h average
  Recommend: Add second Gate 2 reviewer for parallel approval

✅ Spec Maturity: 85% of specs in Type B are fully approved

Suggested Actions:
  1. Accelerate Gate 3 for Feature-C and Feature-D
  2. Add parallel Gate 2 reviewer
  3. Kick off 2 new Type A specs next sprint
```

---

## boundaries

**Define autonomy rules for agents: Always / Ask First / Never**

### Usage

```bash
specify boundaries <command> [options]
```

### Subcommands

### `boundaries init`

Generate initial boundaries template

```bash
specify boundaries init
```

Profile selection:

```
? Select Team Profile:
  ☐ Startup (Permissive - max autonomy)
  ☐ Balanced (Moderate - mixed oversight)
  ☐ Enterprise (Strict - high control)

? Selected: Startup

Generated boundaries.yml with:
  - 30 Always (auto-approved)
  - 15 Ask First (human approval needed)
  - 5 Never (strictly prohibited)
```

### `boundaries define <category> <decision>`

Add or modify a boundary rule

```bash
specify boundaries define code_structure variable_naming Always
```

Prompts:

```
? Category: code_structure
? Decision Type: variable_naming
? Rule: Always / Ask First / Never [Always]
? Reason: Follows linter rules automatically
```

Result:

```
✅ Boundary defined: variable_naming = Always
   Reason: Follows linter rules automatically
```

### `boundaries audit`

Review boundary effectiveness over time

```bash
specify boundaries audit
```

Output:

```
Boundary Effectiveness Audit

Category: code_structure
  ✅ variable_naming (Always) → agents make good decisions 100%
  ⚠️ function_naming (Ask First) → 40% of approvals unnecessary
  ✅ file_organization (Ask First) → catches issues 60% of time

Category: implementation
  ✅ algorithm_selection (Ask First) → catches issues 50% of time
  🔴 caching (Ask First) → 90% of questions could be Always

Category: security
  ✅ input_validation (Never) → strict, correct

Health Score: 🟡 Moderate (72/100)
Goal: 80+ (high autonomy, occasional Ask First for high-impact)
```

### `boundaries profile`

Switch team profile

```bash
specify boundaries profile
```

Menu:

```
? Select Team Profile:
  ☐ Startup (30 Always, 15 Ask First, 5 Never)
  ☐ Balanced (20 Always, 20 Ask First, 10 Never)
  ☐ Enterprise (10 Always, 25 Ask First, 10 Never)

? Selected: Balanced
✅ Balanced profile loaded
```

### `boundaries check <decision>`

Check if a specific decision is allowed before agent executes it

```bash
specify boundaries check "Should I use async/await?"
```

Result:

```
Decision: "Should I use async/await?"
Category: implementation
Rule: async_vs_sync = Ask First

⚠️ This decision requires human approval
Status: BLOCKED
Route to: Product Builder review
Expected approval time: < 2 hours
```

### `boundaries report`

Generate distribution and health report

```bash
specify boundaries report
```

Output:

```
Boundary Distribution Report

Always (Auto-approved): 30 rules (54%)
  → Routine decisions, expected high success rate

Ask First (Human approval): 15 rules (27%)
  → High-impact decisions, typical approval rate 80%

Never (Prohibited): 10 rules (19%)
  → Security/compliance, 100% blocked

Health Indicators:
  ✅ Always: Agents consistently make good decisions
  ✅ Ask First: Approvals adding genuine value
  ✅ Never: Rules respected, no violations

Recommendations:
  - If Always decisions fail >10%: convert to Ask First
  - If Ask First approvals >90%: convert to Always
  - Review quarterly as team grows
```

---

## waves

**Organize tasks into parallel execution waves for fast implementation**

### Usage

```bash
specify waves <command> [options]
```

### Subcommands

### `waves plan`

Generate wave organization from tasks

```bash
specify waves plan
```

Analyzes task dependencies:

```
Analyzing tasks.md...

Total Tasks: 8
Maximum Parallelization: 3 agents simultaneously

Wave Analysis:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Wave 1 (Independent - 3 agents parallel)
  T1: Setup database schema (1h)
  T2: Create API scaffold (1h)
  T3: Write tests for util functions (1h)
  ⚡ Parallelization: 3 agents simultaneously
  ⏱️  Critical path: 1 hour (not 3 hours)

Wave 2 (Depends on Wave 1 - 2 agents parallel)
  T4: Implement API endpoints (2h) → requires T1 + T2
  T5: Write integration tests (1h) → requires T3
  ⚡ Parallelization: 2 agents simultaneously
  ⏱️  Critical path: 2 hours (not 3 hours)

Wave 3 (Depends on Wave 2 - 1 agent blocking)
  T6: E2E testing (1h) → requires T4 + T5
  ⚡ Parallelization: 1 agent (no parallelization)
  ⏱️  Critical path: 1 hour

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Total Sequential Time: 6 hours
Total Parallel Time: 4 hours
💨 Speedup: **1.5x faster** with parallelization
```

### `waves optimize`

Find parallelization opportunities

```bash
specify waves optimize
```

Detects opportunities:

```
Optimization Analysis

Current State:
  ✅ Wave 1: 3 tasks, fully parallel
  ⚠️ Wave 2: Can T4 and T5 run in parallel?
     → Yes! Dependencies independent
  ⚠️ Wave 3: Can T6 split into sub-tasks?
     → Yes! E2E tests can run in separate browsers

Opportunities Found: 3

Suggested Changes:
  1. Split T6 into T6a (browser A), T6b (browser B)
     Impact: Wave 3 time reduction 1h → 30min

  New Total: 6h → 3.5h = **1.7x faster**
```

### `waves assign <wave>`

Assign agents to tasks in a wave

```bash
specify waves assign wave-1
```

Interactive assignment:

```
Wave 1 Agent Assignment

Task T1 (Database): Assign to [Agent A]
Task T2 (API): Assign to [Agent B]
Task T3 (Tests): Assign to [Agent C]

Load Balancing:
  Agent A: 1h (Database) ✅
  Agent B: 1h (API) ✅
  Agent C: 1h (Tests) ✅
  Balance: 100% (perfectly distributed)

Wave 1 Ready: Agents A, B, C start simultaneously
```

### `waves timeline`

Visualize execution timeline

```bash
specify waves timeline
```

Output:

```
Wave Execution Timeline (3 agents, 4 hours total)

0h     Wave 1 Starts (T1, T2, T3 parallel)
       |████ T1 (1h) Agent A
       |████ T2 (1h) Agent B
       |████ T3 (1h) Agent C
       |
1h     Wave 2 Starts (T4, T5 parallel, depend on W1)
       |██████ T4 (2h) Agent A - depends on T1+T2
       |██ T5 (1h) Agent B - depends on T3
       |
3h     Wave 3 Starts (T6 blocking final integration)
       |███ T6 (1h) Agent C - depends on T4+T5
       |
4h     ✅ COMPLETE

Total Project Time (sequential): 6 hours
Total Project Time (parallel): 4 hours
Speedup: 1.5x faster ⚡
```

### `waves validate`

Verify wave dependency correctness

```bash
specify waves validate
```

Checks all dependencies:

```
Dependency Validation

Wave 1:
  T1 (DB schema): ✅ No dependencies
  T2 (API scaffold): ✅ No dependencies
  T3 (Util tests): ✅ No dependencies

Wave 2:
  T4 (API endpoints):
    ✅ Depends: T1 ✓ (Wave 1 complete)
    ✅ Depends: T2 ✓ (Wave 1 complete)
  T5 (Integration tests):
    ✅ Depends: T3 ✓ (Wave 1 complete)

Wave 3:
  T6 (E2E tests):
    ✅ Depends: T4 ✓ (Wave 2 complete)
    ✅ Depends: T5 ✓ (Wave 2 complete)

✅ All dependencies valid
✅ No circular dependencies
✅ Wave ordering correct
```

### `waves risk-assess`

Identify bottlenecks and risks

```bash
specify waves risk-assess
```

Output:

```
Risk Assessment

🔴 Critical Path: Wave 3 (T6 blocking)
   If T6 takes 3h instead of 1h, project 2h behind
   Mitigation: Pre-stage test infrastructure

🟡 Bottleneck: Wave 2 (T4 depends on T1 completion)
   If T1 takes 2h instead of 1h, T4 delayed 1h
   Mitigation: Ensure T1 completes on time

✅ No high-risk file conflicts
✅ Agent workload balanced

Recommendation: T6 is critical, monitor closely
```

---

## sprint-sync

**Run all 4 SCRUM ceremonies integrated with SDD (planning, daily, review, retro)**

### Usage

```bash
specify sprint-sync <ceremony> [options]
```

### Subcommands

### `sprint-sync sprint-planning`

Run Sprint Planning ceremony (dual backlog selection)

```bash
specify sprint-sync sprint-planning
```

Interactive flow:

```
🎯 SCRUM Sprint Planning (1-2 hours)

Step 1: Type A Selection (Specs to Develop)
  ? Which new specs should we develop this sprint?
  ☐ Feature-D (Low, 12 PA hours)
  ☐ Feature-E (Medium, 20 PA hours)
  ☐ Feature-F (Low, 8 PA hours)

  Selected: Feature-D, Feature-F

Step 2: Type B Selection (Approved Specs to Implement)
  ? Which approved specs should we implement?
  ☐ Feature-X (Low, 2 waves, 4 agent hours)
  ☐ Feature-Y (Medium, 3 waves, 8 agent hours)
  ☐ Feature-Z (High, 4 waves, 16 agent hours, partial)

  Selected: Feature-X, Feature-Y

Step 3: Capacity Check
  PA: 40 hours → 20 Type A + 4 review = 24 hours ✅ OK
  PB1: 40 hours → Design + review + implementation = 30 hours ✅ OK
  PB2: 40 hours → Tasks + review = 32 hours ✅ OK

Step 4: Sprint Goal
  ? What is our sprint goal?
  Goal: "Deliver 2 features, develop 2 new specs to Type B ready"

✅ Sprint 4 Planning Complete
   Type A: 2 specs
   Type B: 2 specs
   Goal committed
```

### `sprint-sync daily-check`

Daily Standup (async template or sync meeting)

```bash
specify sprint-sync daily-check
```

Output (async form):

```
📋 Daily Standup [Date]

Gate Status:
  [ ] Gate 1 (Feature-D): Pending (SLA expires in 2h)
  [ ] Gate 2 (Feature-E): In review
  [ ] Gate 3 (Feature-C): Pending

Implementation Progress:
  [ ] Feature-X Wave 1: 100% complete
  [ ] Feature-X Wave 2: 50% complete
  [ ] Feature-Y Wave 1: 0% (waiting approval)

Blockers:
  [ ] Code review delay on T4 (3+ hours)
  [ ] Gate 2 review pending

Spec Deviations:
  [ ] Feature-X: Using different API format (accepted, spec updated)

Output: Form saved as daily-check-[DATE].md
```

### `sprint-sync sprint-review`

Sprint Review ceremony (demo + showcase + metrics)

```bash
specify sprint-sync sprint-review
```

Flow:

```
🎉 SCRUM Sprint Review (1 hour)

Part 1: Type B Demo (Working Features)
  ❓ Demo Feature-X
  ✅ AC1: User can create account
  ✅ AC2: Email verification works
  ✅ AC3: Profile saves correctly
  Stakeholder Feedback: "Perfect!"

Part 2: Type A Showcase (Developed Specs)
  ❓ Review Spec for Feature-D
  Stakeholder: "Good, proceed to design"

Part 3: Backlog Refinement
  ? Any priority changes?
  Stakeholder: "Feature-G is now critical"

Part 4: Metrics
  Type B Delivered: 2 features ✅
  Type A Progressed: 2 specs ✅
  Gate SLA: 80% on-time ⚠️

✅ Sprint Review Complete
```

### `sprint-sync retro-check`

Retrospective ceremony (inspection + learning + anti-patterns)

```bash
specify sprint-sync retro-check
```

Output:

```
🔍 SCRUM Retrospective (1 hour)

Part 1: Spec Quality
  Feature-X Spec: 95% fidelity ✅
  Feature-Y Spec: 80% fidelity ⚠️ (agent improved design)
  Action: Improve API spec template

Part 2: Gate Effectiveness
  Gate 1: ✅ Caught missing requirement
  Gate 2: ⚠️ 8h average (over 4h SLA)
  Gate 3: ✅ Caught task issue
  Action: Add Gate 2 parallel reviewer

Part 3: Process Calibration
  SDD intensity: Proportional ✅
  Team satisfaction: 8/10 ✅
  Velocity: Consistent ✅

Part 4: Anti-patterns (Auto-run)
  📊 Run anti-pattern-check... [processing]
  Result: 1 spec over-specified, otherwise clean

✅ Retrospective Complete
  3 action items for next sprint
  Health: 🟢 Good
```

---

## anti-pattern-check

**Detect 6 SDD anti-patterns and generate improvement recommendations**

### Usage

```bash
specify anti-pattern-check <command> [options]
```

### Subcommands

### `anti-pattern-check scan`

Scan all project artifacts for anti-patterns

```bash
specify anti-pattern-check scan
```

Output:

```
🔍 Scanning SDD Artifacts...

Projects Scanned:
  ✅ specs/ (8 specifications)
  ✅ plans/ (8 technical plans)
  ✅ tasks/ (8 task lists)

FINDINGS SUMMARY

🔴 High Severity Issues (3):
  1. Over-specification: feature-A-spec.md (850 lines)
  2. Specification theater: Gate 2 reviews taking 10 min
  3. Markdown infinity: feature-Y-spec.md (520 lines)

🟡 Medium Severity Issues (2):
  1. Zombie documentation: legacy-feature (not read in 4 sprints)
  2. SDD as control: 55% boundaries are "Ask First"

🟢 Low Severity Issues (0)

Overall Health: 🟡 Warning

? Generate detailed report? [Y/N]
```

### `anti-pattern-check deep-dive <pattern>`

Deep analysis of specific anti-pattern

```bash
specify anti-pattern-check deep-dive over-specification
```

Example output:

```
Artifact: feature-A-spec.md

Analysis:
  Line Count: 850 lines (target: 300-400)
  Problem: Implementation details, excessive alternatives

Recommendations:
  1. Remove Implementation Notes (belongs in design phase) - saves 300 lines
  2. Move Alternatives to separate doc - saves 100 lines
  3. Trim appendix - saves 100 lines

  Result: 850 → 320 lines (62% reduction)
```

### `anti-pattern-check trend`

Show anti-pattern history

```bash
specify anti-pattern-check trend
```

Output:

```
Anti-Pattern Trends (Last 4 Sprints)

Over-Specification:
  Sprint 1: 1 spec ✅ (fixed)
  Sprint 2: 2 specs ⚠️
  Sprint 3: 1 spec ✅
  Sprint 4: 1 spec (feature-A) ⚠️
  Trend: Stable but recurring

Specification Theater:
  Sprint 1: 0 issues ✅
  Sprint 2: 1 issue
  Sprint 3: 2 issues 🚨
  Sprint 4: 1 issue
  Trend: Recurring - needs process fix

Goal: Reduce to 0 by Sprint 6
```

### `anti-pattern-check rules`

View or customize detection rules

```bash
specify anti-pattern-check rules
```

Current rules displayed:

```
Current Detection Rules:
  1. Over-spec: Line count > 600 AND sections > 5
  2. Zombie doc: Not updated > 60 days
  3. Theater: Gate review < 15 min AND approval 100%
  4. Control: Ask First + Never > 50%
  5. Markdown infinity: Line count > 800 OR 5+ subsections
  6. Fake agile: Stories start with "Implement" or "Add"

? Customize? [Y/N]
  Over-spec threshold: 600 → 500 (more strict)
  Zombie threshold: 60 → 45 days
```

### `anti-pattern-check fix-suggestions`

Get actionable fixes

```bash
specify anti-pattern-check fix-suggestions feature-a-spec.md
```

Output:

```
Issue: Over-Specification (feature-A-spec.md)
Severity: 🔴 High

Fix Suggestions (Priority Order):

1. [High Impact] Remove Implementation Details → saves 200 lines
2. [Medium Impact] Consolidate Acceptance Criteria → saves 50 lines
3. [Low Impact] Archive Alternatives → saves 100 lines

Total Estimated Reduction: 350 lines
Estimated Time Savings: 60 minutes review + 30 minutes implementation

Recommendation: Apply all 3 fixes
```

### `anti-pattern-check report`

Generate comprehensive report

```bash
specify anti-pattern-check report
```

Output:

```
Saving report to: anti-pattern-report.md

✅ Report generated with:
   - All 6 anti-patterns analyzed
   - Trend analysis (historical)
   - Risk assessment
   - Actionable recommendations
   - Health score

See anti-pattern-report.md for details
```

---

## Quick Command Cheat Sheet

```bash
# Setup
specify constitution-scrum              # Initialize team
specify boundaries init                 # Define autonomy

# Development Flow
specify specify                          # Create new spec
specify gates list                       # Check gate status
specify gates approve <feature> 1        # Approve Gate 1

# Sprint Management
specify sprint-sync sprint-planning      # Plan sprint
specify sprint-sync daily-check          # Daily standup
specify sprint-sync sprint-review        # End sprint
specify sprint-sync retro-check          # Retrospective

# Advanced
specify waves plan                       # Organize tasks
specify backlog status                   # Check backlog health
specify anti-pattern-check scan         # Check quality

# Integration
specify backlog sync-notion              # Sync with Notion
```

---

## Need Help?

```bash
specify help <command>          # Get help for specific command
specify constitution-scrum --interactive   # Step-by-step guide
```

For more information, see [README.md](README.md) or [INSTALLATION.md](INSTALLATION.md).
