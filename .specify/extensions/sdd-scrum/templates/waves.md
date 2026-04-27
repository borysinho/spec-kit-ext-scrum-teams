# Task Waves: Parallelization Plan

**Feature**: [Feature Name]  
**Total Tasks**: [Number]  
**Wave Count**: [Number]  
**Max Parallelization**: [Number concurrent tasks]  
**Estimated Total Time**: [Hours] (sequential) → [Hours] (parallel)

---

## Wave Structure

Tasks are organized into **waves** (parallel execution batches) based on dependencies.  
Tasks in the same wave have NO interdependencies and can run simultaneously.

### Wave Dependencies Graph

```
Wave 1 (T1, T2, T3)  ← No dependencies, can start immediately
        ↓
Wave 2 (T4, T5)      ← Depends on Wave 1, starts after Wave 1 complete
        ↓
Wave 3 (T6)          ← Depends on Wave 2, final task
```

---

## Detailed Wave Plan

### Wave 1: Foundational Setup

**Status**: Ready (no dependencies)  
**Duration**: [X hours]  
**Parallelization**: 3 agents simultaneously

| Task ID | Task Name          | Files                | Complexity | Dependencies | Agent   | Status         |
| ------- | ------------------ | -------------------- | ---------- | ------------ | ------- | -------------- |
| T1      | [Task Description] | [file1.js, file2.js] | Low        | None         | Agent A | ⏳ Not Started |
| T2      | [Task Description] | [file3.js]           | Medium     | None         | Agent B | ⏳ Not Started |
| T3      | [Task Description] | [test1.spec.js]      | Low        | None         | Agent C | ⏳ Not Started |

**Success Criteria**:

- [ ] T1 complete with atomic commit
- [ ] T2 complete with atomic commit
- [ ] T3 complete with atomic commit
- [ ] All Wave 1 tests passing

---

### Wave 2: Integration Layer

**Status**: Ready after Wave 1  
**Duration**: [X hours]  
**Parallelization**: 2 agents simultaneously  
**Depends On**: Wave 1 (T1, T2, T3)

| Task ID | Task Name          | Files                           | Complexity | Dependencies | Agent   | Status     |
| ------- | ------------------ | ------------------------------- | ---------- | ------------ | ------- | ---------- |
| T4      | [Task Description] | [file4.js, file1.js (modified)] | Medium     | T1, T2       | Agent A | ⏳ Blocked |
| T5      | [Task Description] | [file5.js, test2.spec.js]       | Medium     | T1           | Agent B | ⏳ Blocked |

**Success Criteria**:

- [ ] T4 complete, builds on T1/T2
- [ ] T5 complete, builds on T1
- [ ] No conflicts between T4 and T5
- [ ] Integration tests passing

---

### Wave 3: Final Integration & Tests

**Status**: Ready after Wave 2  
**Duration**: [X hours]  
**Parallelization**: 1 agent  
**Depends On**: Wave 2 (T4, T5)

| Task ID | Task Name          | Files                           | Complexity | Dependencies | Agent   | Status     |
| ------- | ------------------ | ------------------------------- | ---------- | ------------ | ------- | ---------- |
| T6      | [Task Description] | [integration.test.js, index.js] | High       | T4, T5       | Agent A | ⏳ Blocked |

**Success Criteria**:

- [ ] End-to-end tests passing
- [ ] All acceptance criteria from spec met
- [ ] No regressions in existing code
- [ ] Performance benchmarks met

---

## Optimization Insights

### Parallelization Efficiency

- **Wave 1**: 3 agents parallel = **3x speedup**
- **Wave 2**: 2 agents parallel = **2x speedup**
- **Wave 3**: 1 agent = no parallelization (blocking final integration)

### Critical Path

The **critical path** determines minimum project duration:

```
Sequential (no parallelization): T1 → T2 → T3 → T4 → T5 → T6 = [X + X + X + X + X + X] = [Total] hours

Parallel (with waves):
  Wave 1: max(T1, T2, T3) = [X] hours
  Wave 2: max(T4, T5) = [X] hours
  Wave 3: T6 = [X] hours
  Total: [X] + [X] + [X] = [Total] hours

**Speedup**: Original [Y] hours / Parallel [Z] hours = **[Ratio]x faster**
```

### Can Any Tasks Be Parallelized Further?

- [ ] T4 and T5 are independent (no file conflicts)?
- [ ] T6 truly depends on both T4 and T5 output?
- [ ] Can T3 start earlier (before T1/T2 complete)?

---

## Agent Assignment Strategy

### By Complexity Level

- **Low Complexity**: Assign to newer/less experienced agents
- **Medium Complexity**: Balanced assignment
- **High Complexity**: Assign to senior agents or pair with technical lead

### By Task Affinity

- **Backend**: Agent A (specializes in APIs)
- **Frontend**: Agent B (specializes in UI)
- **Testing**: Agent C (specializes in test writing)

### Load Balancing

```
Agent A: T1 (low) + T4 (medium) + T6 (high) = [Total hours]
Agent B: T2 (medium) + T5 (medium) = [Total hours]
Agent C: T3 (low) = [Total hours]

Load Distribution: Aim for roughly equal hours per agent
```

---

## Execution Timeline

```
Timeline (in hours):

0h     Wave 1 Starts
       T1, T2, T3 execute in parallel
       |
       | (all complete by hour [X])
       |
[X]h   Wave 2 Starts
       T4, T5 execute in parallel
       |
       | (all complete by hour [Y])
       |
[Y]h   Wave 3 Starts
       T6 executes
       |
       | (complete by hour [Z])
       |
[Z]h   ✅ COMPLETE
```

---

## Risk Mitigation

### Dependency Risks

- [ ] Are Wave 2 dependencies fully satisfied by Wave 1?
- [ ] Is there a missing intermediate task?
- [ ] Are file conflicts possible between parallel tasks?

### Execution Risks

- [ ] If T4 fails, does T6 still have data from T5?
- [ ] Can agents work independently or do they need real-time sync?

### Mitigation Actions

- [ ] Add sentinel task after Wave 1 to verify outputs
- [ ] Create rollback plan if Wave 3 detects issues
- [ ] Establish checkpoint before Wave 2 starts

---

## Wave Approval Checklist

Before proceeding to implementation:

- [ ] All tasks have clear, atomic scope (1-3 files max)
- [ ] Dependencies are correctly ordered
- [ ] No circular dependencies between waves
- [ ] Agent assignments reviewed (no conflicts)
- [ ] Estimated hours per task reviewed
- [ ] Success criteria for each task are measurable

---

## Monitoring During Execution

### Daily Check-in

- **Wave 1**:
  - [ ] T1 % complete: \_\_\_%
  - [ ] T2 % complete: \_\_\_%
  - [ ] T3 % complete: \_\_\_%
  - [ ] Any blockers? [Y/N]

- **Wave 2**: (after Wave 1 complete)
  - [ ] T4 % complete: \_\_\_%
  - [ ] T5 % complete: \_\_\_%
  - [ ] Any blockers? [Y/N]

- **Wave 3**: (after Wave 2 complete)
  - [ ] T6 % complete: \_\_\_%
  - [ ] All acceptance criteria met? [Y/N]

### Red Flags

🚩 A wave is taking 2x longer than estimated  
🚩 Task blocking another task in same wave  
🚩 Agent discovered missing task mid-implementation  
🚩 File conflicts between parallel tasks

---

## Post-Implementation Review

- [ ] Did parallelization achieve expected speedup?
- [ ] Which tasks could have been parallelized further?
- [ ] Were task estimates accurate?
- [ ] Any unforeseen dependencies?

---

**Document Version**: 1.0  
**Created**: [Date]  
**Last Updated**: [Date]
