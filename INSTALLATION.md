# SDD-SCRUM Installation Guide

Complete setup guide for small teams (2-5 people) getting started with SDD + SCRUM.

## Prerequisites

- ✅ Spec-Kit CLI installed (`specify` command available)
- ✅ Team of 2-5 people
- ✅ ~30 minutes for initial setup
- ✅ (Optional) Notion account if using backlog sync

## Step 1: Install the Extension (2 minutes)

```bash
specify extension add sdd-scrum
```

Verify installation:

```bash
specify extension list | grep sdd-scrum
```

Should show: `sdd-scrum v1.0.0 (installed)`

## Step 2: Initialize Project (10 minutes)

Navigate to your project root:

```bash
cd ~/my-project
```

Run setup wizard:

```bash
specify constitution-scrum
```

This will prompt you for:

1. **Project Name**: "My Startup API"
2. **Team Size**: 3 (or 2-5)
3. **Sprint Duration**: 2 (weeks)
4. **Product Architect**: Name of spec designer/approver
5. **Product Builders**: Names of 1-2 implementers
6. **Agile Enabler**: Name of facilitator (can be rotating role)

Output creates:

- `constitution-scrum.md` - Team charter with roles mapped to SDD phases
- `gates-registry.json` - Gate tracking (initialized)
- `config.yml` - Configuration file (ready to customize)

## Step 3: Customize Configuration (10 minutes)

Open `config.yml` and review/edit:

### Team Configuration

```yaml
team:
  product_architect:
    name: "Alice"
    availability_hours: 40
  product_builders:
    - name: "Bob"
      availability_hours: 40
  agile_enabler:
    name: "Carol"
    availability_hours: 20 # Part-time OK
```

### Sprint Schedule

```yaml
sprint:
  duration_weeks: 2 # 1-3 weeks
  start_day: "Monday"
  start_time: "09:00"

ceremonies:
  daily_scrum:
    format: "async" # Use template, not meetings
    async_deadline: "14:00" # Deadline for standup form
```

### Gate SLAs

```yaml
gates:
  gate_1_requirements:
    sla_hours: 4 # Aggressive for small teams
  gate_2_design:
    sla_hours: 4
  gate_3_tasks:
    sla_hours: 2
  final_review_implementation:
    sla_hours: 4
```

### (Optional) Notion Integration

```yaml
notion:
  enabled: true
  database_url: "https://notion.so/YOUR-DATABASE-ID"
  api_key: "secret_YOUR_API_KEY"
```

## Step 4: Setup Autonomy Boundaries (5 minutes)

Define what agents can do autonomously:

```bash
specify boundaries init
```

Choose a profile:

- **startup** (most autonomy): Good for small experienced teams
- **balanced** (moderate): Good for mixed experience
- **enterprise** (strict): Good if you need lots of oversight

Review the generated `boundaries.yml` and adjust if needed:

```bash
specify boundaries audit
```

## Step 5: Verify Setup

Run a quick health check:

```bash
# Check all commands available
specify gates list
specify backlog status
specify waves plan

# Check configuration loaded
cat config.yml | grep -A 3 "team:"
```

All should work without errors.

## Step 6: Run First Sprint Planning (15 minutes)

```bash
specify sprint-sync sprint-planning
```

This will:

1. Ask you to select Type A specs (new to develop)
2. Ask you to select Type B specs (already approved, ready to implement)
3. Do capacity check (human hours vs team capacity)
4. Show sprint summary

## Step 7: Create Your First Spec

Use standard Spec-Kit:

```bash
specify specify
```

Answer prompts:

- **Feature name**: "User Authentication"
- **User stories**: "As a user, I want to log in..."
- **Acceptance criteria**: AC1, AC2, AC3...

This creates `specification-user-authentication.md`

## Step 8: Run First Gate Review

```bash
specify gates approve user-authentication 1
```

Answer:

- **Approver**: (Your PA name)
- **Comments**: "Requirements clear and complete"

Updates `gates-registry.json` with approval.

## Step 9: Run Daily Standup (Async)

Instead of meetings, use async template:

```bash
specify sprint-sync daily-check
```

Fills out form with:

- Gate status
- Implementation progress
- Blockers
- Team energy

Result is saved as `daily-check-[DATE].md`

## Step 10: Run First Sprint Review (30 minutes)

At end of sprint:

```bash
specify sprint-sync sprint-review
```

Shows:

- Type B demos (working features)
- Type A showcases (specs for feedback)
- Metrics (velocity, gate compliance)
- Backlog adjustments

## Step 11: Run Retrospective

After sprint review:

```bash
specify sprint-sync retro-check
```

Includes:

- Spec quality inspection
- Gate effectiveness
- **Anti-pattern detection** (automatic)
- Team action items

Generates `anti-pattern-report.md` with findings + recommendations.

## Step 12: Start Next Sprint

Back to step 6. You're in the rhythm now!

---

## Configuration Profiles

### Profile 1: 2-Person Startup (Bootstrap)

```yaml
team:
  size: 2
  product_architect: "Alice (PA + PB1)"
  product_builders:
    - name: "Bob (PB2 + AE)"
  agile_enabler: "Bob" # Same person

sprint:
  duration_weeks: 1 # Weekly sprints for fast feedback

gates:
  gate_1_sla_hours: 2 # Even more aggressive
  gate_2_sla_hours: 2
  gate_3_sla_hours: 1
  final_review_sla_hours: 2

ceremonies:
  sprint_planning:
    duration_minutes: 45 # Shorter
  daily_scrum:
    format: "async"
  sprint_review:
    duration_minutes: 30 # Combined with retro
  retrospective:
    duration_minutes: 30 # Combined with review
```

### Profile 2: 5-Person Startup (Scaling)

```yaml
team:
  size: 5
  product_architect: "Alice"
  product_builders:
    - "Bob"
    - "Carol"
    - "David"

sprint:
  duration_weeks: 2

gates:
  gate_1_sla_hours: 4
  gate_2_sla_hours: 4 # Add second reviewer for parallel
  gate_3_sla_hours: 2

ceremonies:
  daily_scrum:
    format: "synchronous" # Larger team can sync
    time: "09:30"
```

## Notion Setup (Optional)

If using Notion backlog:

1. **Create Notion Database** with these columns:
   - Title (text)
   - Phase (select: 1, 2, 3, Approved)
   - Gates Passed (checkbox x 3: Gate1, Gate2, Gate3)
   - Complexity (select: Low, Medium, High)
   - Assigned To (person select)

2. **Get API Token**:
   - Go to notion.so/integrations
   - Click "New integration"
   - Name it "SDD-SCRUM"
   - Copy token

3. **Get Database URL**:
   - Open database in Notion
   - Click "..." menu
   - Select "Copy link to database"

4. **Update config.yml**:

   ```yaml
   notion:
     enabled: true
     database_url: "YOUR-DATABASE-URL-HERE"
     api_key: "YOUR-API-TOKEN-HERE"
   ```

5. **Sync**:
   ```bash
   specify backlog sync-notion
   ```

## Troubleshooting

**Error: `specify: command not found`**

- Install Spec-Kit first: `npm install -g spec-kit`

**Error: `sdd-scrum extension not found`**

- Reinstall: `specify extension add sdd-scrum`

**Config.yml not loading**

- Check it's in `.specify/extensions/sdd-scrum/config.yml`
- Verify YAML syntax (no tab characters, only spaces)

**Gates not updating**

- Confirm `gates-registry.json` is writable
- Check `gates-registry.json` has valid JSON

**Notion sync failing**

- Verify API token has database access
- Check database URL is correct
- Run `specify backlog sync-notion --debug` for details

---

## Next Steps

✅ Setup complete! Now:

1. **Learn commands**: `specify help gates` (for any command)
2. **Read templates**: Look at generated `constitution-scrum.md`
3. **Follow tutorial**: See `docs/walkthrough/first-feature.md`
4. **Customize for your team**: Adjust `config.yml` thresholds

---

**Need help?** Check [FAQ.md](../FAQ.md) or start a discussion in Spec-Kit community.
