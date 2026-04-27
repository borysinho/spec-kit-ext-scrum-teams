# Anti-Pattern Detection Report

**Project**: [Project Name]  
**Sprint**: [Sprint Number]  
**Scan Date**: [Date]  
**Scan Scope**: [Specs/plans/tasks/implementation]

---

## Executive Summary

This report detects **6 common SDD anti-patterns** in your artifacts and provides recommendations to maintain process health.

**Overall Health**: 🟢 Healthy / 🟡 Warning / 🔴 Critical

---

## Anti-Pattern #1: Over-Specification

**What**: Specs that are 3x-10x more detailed than necessary, with excessive verbosity.

### Detection Results

| Artifact          | File Size | Complexity | Assessment   | Recommendation                                     |
| ----------------- | --------- | ---------- | ------------ | -------------------------------------------------- |
| feature-A-spec.md | 850 lines | High       | 🔴 Over-spec | Reduce to 300-400 lines, focus on "what" not "how" |
| feature-B-spec.md | 400 lines | Medium     | 🟢 Healthy   | Acceptable level of detail                         |
| feature-C-spec.md | 250 lines | Low        | 🟢 Healthy   | Good proportionality                               |

### Problem Assessment

- **Symptom**: Spec contains implementation details (which algorithm, which library, specific code patterns)
- **Impact**: Implementation takes longer because spec is overwhelming, agents struggle to extract key requirements
- **Cost**: Spec takes 40% longer to review, update time increases 3x

### Recommendations

1. **Spec Template Simplification**
   - Remove "Implementation Notes" section (move to design phase)
   - Limit requirements to user stories + acceptance criteria
   - One-page summary at top (executive summary)

2. **Review Gate Calibration**
   - Gate 1 reviewer should ask: "Can I understand this in 15 minutes?"
   - If no → send back for simplification

3. **Next Sprint Action**
   - Refactor feature-A-spec to 300-400 lines
   - Measure: How many fewer hours to review?

---

## Anti-Pattern #2: Zombie Documentation

**What**: Specs that exist but are never read, updated, or referenced after creation.

### Detection Results

| Spec                    | Last Updated  | Last Read     | Status    | Severity |
| ----------------------- | ------------- | ------------- | --------- | -------- |
| feature-X-spec.md       | 4 sprints ago | 2 sprints ago | 🟡 Zombie | Medium   |
| legacy-feature-spec.md  | 6 sprints ago | Never         | 🔴 Zombie | High     |
| current-feature-spec.md | Yesterday     | 5 times       | 🟢 Living | —        |

### Problem Assessment

- **Symptom**: Specs in version control but nobody consults them, they drift from reality
- **Impact**: Wasted effort maintaining specs that don't serve team; false sense of documentation
- **Cost**: Spec maintenance overhead without benefit

### Recommendations

1. **Explicit Decision: Spec-First vs Spec-Anchored**
   - Spec-First: Create for implementation, discard after (one-time use)
   - Spec-Anchored: Create and maintain as living doc (ongoing reference)
   - Decide consciously for each feature

2. **Zombie Doc Audit**
   - Archive specs not updated in 2 sprints
   - Tag as "historical" (archived but searchable)

3. **Maintenance Responsibility**
   - Assign spec owner (who keeps it updated during implementation)
   - Retro question: "Which specs were most useful? Why?"

4. **Next Sprint Action**
   - Archive feature-X-spec.md
   - Decide: legacy-feature-spec.md stays or archive?
   - Establish 2-sprint review cycle for old specs

---

## Anti-Pattern #3: Specification Theater

**What**: Specs written and gate reviews performed, but reviews are superficial (no real evaluation).

### Detection Results

| Gate                  | Feedback Quality         | Time Spent | Approval Rate | Assessment        |
| --------------------- | ------------------------ | ---------- | ------------- | ----------------- |
| Gate 1 (Requirements) | Detailed, 3 issues found | 45 min     | 80% approved  | 🟢 Genuine review |
| Gate 2 (Design)       | Brief ("looks good")     | 10 min     | 100% approved | 🔴 Theater        |
| Gate 3 (Tasks)        | Moderate, 1 issue found  | 20 min     | 95% approved  | 🟢 Adequate       |

### Problem Assessment

- **Symptom**: Gate approvals with no feedback, review time <10 min, 100% pass rate
- **Impact**: Gates become checkboxes instead of quality control; real issues slip through
- **Cost**: Technical debt accumulates, rework needed later

### Recommendations

1. **Gate Review Quality Criteria**
   - Reviewer must document findings (even if "no issues found")
   - Minimum review time: 15-20 min per gate
   - Pass rate should be 80-95% (some specs should need revision)

2. **Reviewer Compensation**
   - Recognition for thorough reviews (not quick approvals)
   - Retro question: "Did Gate 2 catch issues early?"

3. **Next Sprint Action**
   - Assign dedicated Gate 2 reviewer (PA + PB collaboration)
   - Require written feedback form for each review
   - Set SLA: Gate review must include documented findings

---

## Anti-Pattern #4: SDD as Control

**What**: Boundaries system used excessively to restrict agent autonomy, creating micro-management.

### Detection Results

| Boundary Category | Always | Ask First | Never | Assessment                          |
| ----------------- | ------ | --------- | ----- | ----------------------------------- |
| Code structure    | 10     | 2         | 1     | 🟢 Healthy (80% Always)             |
| Architecture      | 3      | 8         | 2     | 🔴 Too restrictive (50% Ask First)  |
| Security          | 0      | 0         | 5     | 🟢 Appropriate (Never for security) |
| Testing           | 5      | 4         | 0     | 🟡 Balanced                         |

### Problem Assessment

- **Symptom**: > 50% of decisions require human approval, agents constantly blocked
- **Impact**: Parallelization fails, implementation takes 2-3x longer than planned
- **Cost**: Team spend more time approving than building

### Recommendations

1. **Boundary Recalibration**
   - Convert 50% of "Ask First" in architecture → "Always" (for routine patterns)
   - Trust agents for decisions within established patterns
   - Reserve "Ask First" for high-impact or novel decisions

2. **Trust Incrementally**
   - Start restrictive, gradually expand "Always" based on agent track record
   - If agent makes good decisions consistently, increase autonomy

3. **Next Sprint Action**
   - Review architecture boundaries, convert 5 "Ask First" → "Always"
   - Measure: Reduction in approval-related blockers

---

## Anti-Pattern #5: Markdown Infinity

**What**: Spec documents that grow unbounded, 800+ lines, difficult to parse.

### Detection Results

| Spec              | Line Count | Readability        | Assessment         |
| ----------------- | ---------- | ------------------ | ------------------ |
| feature-A-spec.md | 850 lines  | ⭐⭐ Poor          | 🔴 Infinity spiral |
| feature-B-spec.md | 320 lines  | ⭐⭐⭐⭐ Excellent | 🟢 Healthy         |
| feature-C-spec.md | 480 lines  | ⭐⭐⭐ Good        | 🟢 Acceptable      |

### Problem Assessment

- **Symptom**: Specs with excessive sections (background, history, alternatives, appendices)
- **Impact**: Agents struggle to extract key requirements, reviewers overwhelmed
- **Cost**: Time reading > time thinking about requirements

### Recommendations

1. **Specification Template Thinning**
   - Max 400-500 lines per spec
   - One-page summary (mandatory)
   - Key sections only: User Stories, Acceptance Criteria, Design Notes
   - Move alternatives/history to comments or separate doc

2. **Tool/Format Optimization**
   - Explore OpenSpec (generates ~250-line specs vs 800)
   - Use structured notation (EARS for requirements)

3. **Next Sprint Action**
   - Refactor feature-A-spec to 350-400 lines
   - Create template with size guidelines
   - Measure: Spec review time reduction

---

## Anti-Pattern #6: Fake Agile (Fake User Stories)

**What**: Requirements written as technical instructions disguised as user stories.

### Detection Results

| Story                                                                    | Format            | Assessment    |
| ------------------------------------------------------------------------ | ----------------- | ------------- |
| "As a user, I want to login so I can access my account"                  | ✅ Real story     | 🟢 Genuine    |
| "Implement OAuth2 with JWT tokens and Redis session cache"               | ❌ Technical task | 🔴 Fake story |
| "Add 'forgot password' button to login form"                             | ❌ Technical task | 🔴 Fake story |
| "As an admin, I want to view user analytics so I can monitor engagement" | ✅ Real story     | 🟢 Genuine    |

### Problem Assessment

- **Symptom**: User stories start with "Implement X" or "Add Y" instead of "As a user..."
- **Impact**: Specs miss business context, agents over-engineer solutions
- **Cost**: Implementation may not match actual user needs

### Recommendations

1. **Story Format Enforcement**
   - Mandate: "As a [role], I want to [action] so I can [benefit]"
   - Each story must answer: Who? What? Why?
   - Reviewers: Ask "Is this about user behavior or implementation detail?"

2. **Story Refinement**
   - Fake story: "Implement OAuth2 with JWT tokens"
   - Better: "As a user, I want to securely login with username/password"
   - Implementation details go in design phase

3. **Next Sprint Action**
   - Audit all Type A specs for fake stories
   - Refactor any technical tasks back to business-focused stories
   - Train team on EARS notation

---

## Overall Health Score

| Anti-Pattern          | Severity  | Count              | Trend                          |
| --------------------- | --------- | ------------------ | ------------------------------ |
| Over-specification    | 🔴 High   | 1 spec             | 📈 Increasing (address now)    |
| Zombie documentation  | 🟡 Medium | 2 specs            | 📈 Growing (archive old specs) |
| Specification theater | 🔴 High   | 1 gate (Gate 2)    | 📈 Recent (fix process)        |
| SDD as control        | 🟡 Medium | Architecture rules | ➡️ Stable (recalibrate)        |
| Markdown infinity     | 🔴 High   | 1 spec             | 📈 Recurring (fix template)    |
| Fake agile            | 🟢 Low    | 2 stories          | ✅ Minimal (maintain)          |

**Overall Score**: 🟡 **Warning** (address 3 high-severity issues)

---

## Action Plan (Priority Order)

### Sprint [N] Immediate Actions

1. **High Priority: Specification Theater (Gate 2)**
   - [ ] Assign dedicated Gate 2 reviewer
   - [ ] Require documented feedback form
   - [ ] Set minimum review time: 20 minutes
   - **Owner**: Agile Enabler
   - **Target**: All Gate 2 reviews next sprint

2. **High Priority: Markdown Infinity (Feature A Spec)**
   - [ ] Refactor feature-A-spec from 850 → 350-400 lines
   - [ ] Create "one-pager summary" section
   - **Owner**: Product Architect
   - **Target**: Next sprint spec submission

3. **High Priority: Over-Specification (Feature A Spec)**
   - [ ] Remove implementation details from feature-A-spec
   - [ ] Move to design phase artifacts
   - **Owner**: Product Architect
   - **Target**: Before Gate 1 review

### Sprint [N+1] Follow-up Actions

4. **Medium Priority: SDD as Control (Boundaries)**
   - [ ] Review architecture boundaries
   - [ ] Convert 5 "Ask First" → "Always"
   - [ ] Measure: Blocker reduction
   - **Owner**: Technical Lead + Agile Enabler
   - **Target**: Sprint [N+1] start

5. **Medium Priority: Zombie Documentation**
   - [ ] Archive feature-X-spec (hasn't been read in 2 sprints)
   - [ ] Decide on legacy-feature-spec (keep or archive)
   - **Owner**: Product Architect
   - **Target**: End of Sprint [N]

---

## Recommendations Summary

**For Immediate Impact**:

1. Fix Gate 2 review quality (from theater → genuine)
2. Simplify spec templates (remove unnecessary detail)
3. Define clear autonomy boundaries (trust agents more)

**For Long-term Health**:

1. Spec-First vs Spec-Anchored decision framework
2. Regular anti-pattern scans (every sprint)
3. Team training on EARS notation, spec quality

---

## Prevention Strategy

To avoid these anti-patterns recurring:

- **Monthly Scan**: Run anti-pattern check every sprint
- **Team Training**: Retro discussion on anti-patterns quarterly
- **Template Maintenance**: Update templates based on lessons learned
- **Mentoring**: Senior team members review junior writers' specs

---

**Generated By**: `/speckit.anti-pattern-check`  
**Report Date**: [Date]  
**Next Scan**: [Next sprint date]

**Action Items Summary**:

- [ ] Gate 2 review process (Owner: AE, Due: Sprint N start)
- [ ] Feature-A spec refactor (Owner: PA, Due: Before next Gate 1)
- [ ] Boundary recalibration (Owner: Tech Lead, Due: Sprint N+1)
- [ ] Spec template update (Owner: PA, Due: Sprint N+1)
- [ ] Archive zombie specs (Owner: PA, Due: End Sprint N)

---

**Follow-up**: Schedule retro discussion to review action items and impact
