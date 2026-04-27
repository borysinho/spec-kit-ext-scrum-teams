# Contributing to SDD-SCRUM

Thank you for your interest in contributing! This document outlines our guidelines.

---

## Code of Conduct

Be respectful, inclusive, and professional. We're building tools for real teams doing real work.

---

## Getting Started

### Prerequisites

- Spec-Kit installed
- Basic understanding of SDD methodology
- Familiarity with SCRUM ceremonies

### Fork & Setup

```bash
# Fork the repo (if on GitHub)
# Clone your fork
git clone https://github.com/YOUR_USERNAME/sdd-scrum.git
cd sdd-scrum

# Create feature branch
git checkout -b feature/your-feature-name
```

---

## Types of Contributions

### 1. Bug Reports

**Found a bug?**

1. Check existing issues first
2. Create a new issue with:
   - Clear title: `[BUG] What is broken?`
   - Description: What you expected vs what happened
   - Steps to reproduce
   - Environment: OS, Spec-Kit version, team size
   - Example output/error

### 2. Feature Requests

**Have an idea?**

1. Check existing issues + CHANGELOG planned features
2. Create a new issue with:
   - Clear title: `[FEATURE] What should be added?`
   - Use case: Why does your team need this?
   - Expected behavior: How should it work?
   - Acceptance criteria: How to test it?

### 3. Documentation

**Found unclear documentation?**

1. Update the relevant file:
   - Walkthroughs: `docs/walkthrough/`
   - Commands: `docs/COMMANDS.md`
   - Setup: `docs/INSTALLATION.md`
   - Profiles: `docs/templates-gallery/`

2. Test locally (e.g., follow setup-guide.md steps)

3. Submit PR with before/after

### 4. Code Contributions

**Want to add code?**

#### For Prompts (Commands)

1. Commands are stored in `.specify/extensions/sdd-scrum/commands/`
2. Each `.prompt` file is an agent instruction file
3. To modify:
   - Edit the relevant command file
   - Test with: `speckit [command-name] --debug`
   - Update `docs/COMMANDS.md` with examples
   - Update `locales/en.yml` + `locales/es.yml` with any new strings

#### For Templates

1. Templates are in `.specify/extensions/sdd-scrum/templates/`
2. Each `.json` file is a ceremony template
3. To modify:
   - Update the template structure
   - Update relevant command prompt
   - Test with: `speckit [command] [ceremony]`
   - Update documentation

#### For Integrations

1. Integrations are in `.specify/extensions/sdd-scrum/integrations/`
2. To add Slack, GitHub, etc.:
   - Create new folder: `integrations/[tool-name]/`
   - Follow Notion integration pattern (api.js + sync.js + config-template.json)
   - Add hook if needed
   - Update config.yml template
   - Document in setup guide

#### For Hooks

1. Hooks are in `.specify/extensions/sdd-scrum/hooks/`
2. Each `.json` file triggers on a specific event
3. To add:
   - Follow existing hook patterns
   - Ensure idempotent (safe to run multiple times)
   - Document trigger conditions

---

## Pull Request Process

### Before Submitting

1. **Test Locally**

   ```bash
   # Install your changes
   speckit install sdd-scrum --local

   # Test with each team profile
   speckit constitution-scrum  # Test init
   speckit sprint-planning      # Test backlog
   ```

2. **Update Documentation**
   - Update affected docs (COMMANDS.md, INSTALLATION.md, etc.)
   - Update CHANGELOG.md under [Unreleased]
   - Update locales (en.yml, es.yml)
   - Add examples if applicable

3. **Follow Style Guide** (see below)

### Submitting Your PR

1. **Title**: Descriptive and concise
   - ❌ "Fix stuff"
   - ✅ "Add Slack integration for daily standup"

2. **Description**: Include
   - What problem does this solve?
   - How does it work?
   - Any breaking changes?
   - Testing notes

3. **Checklist** (copy into PR):
   ```markdown
   - [ ] I tested this locally with my team profile
   - [ ] I updated documentation (COMMANDS.md, setup-guide.md, etc.)
   - [ ] I updated CHANGELOG.md under [Unreleased]
   - [ ] I updated locales (en.yml, es.yml)
   - [ ] My changes follow the style guide
   - [ ] I added examples or tests where applicable
   ```

### Review Process

- Maintainers will review within 5 business days
- Feedback will be constructive
- Changes requested? Update PR and we'll re-review
- Approved? Your PR will be merged and credited

---

## Style Guide

### Prompts (Agent Instructions)

**Pattern**:

```
PURPOSE
[Clear one-liner about what this command does]

USER CONTEXT
[What the user is trying to accomplish]

OUTPUTS
[What results the user should see]

WORKFLOW
[Step-by-step what happens]

GUARDRAILS
[What NOT to do]
```

**Example** (from constitution-scrum.prompt):

```
PURPOSE: Initialize team + gates + first sprint

USER CONTEXT: First time using SDD-SCRUM. Need to set up team roles and approvals.

OUTPUTS:
- TEAM_DIRECTORY.md
- gates-registry.json
- Initial sprint planning

WORKFLOW:
1. Ask team name
2. Ask Product Architect name + email
3. Ask Product Builder names + emails
4. Ask Agile Enabler name + email
5. Ask sprint duration (1 or 2 weeks)
6. Create artifacts

GUARDRAILS:
- Don't auto-assign gate SLAs (ask for overrides)
- Don't skip stakeholder list
```

### Templates (JSON)

**Pattern**:

```json
{
  "metadata": {
    "version": "1.0.0",
    "description": "What this template is for",
    "created_at": "2024-01-01",
    "ceremony": "sprint-planning|daily-check|sprint-review|retro-check"
  },
  "sections": [
    {
      "title": "Section Title",
      "description": "What to fill in here",
      "example": "Example value"
    }
  ]
}
```

### Documentation

**Markdown Style**:

- Headings: H1 (#), H2 (##), H3 (###) only
- Code blocks: Include language (`bash, `yaml, ```json)
- Lists: Use - for unordered, numbered for ordered
- Links: [text](relative-path) for internal, [text](https://...) for external
- Emphasis: **bold** for important, _italic_ for UI elements

**Examples**:

```markdown
### Setup Notion (8 Steps)

#### Step 1: Create Database

1. Go to [Notion.so](https://notion.so)
2. Create new database: [Create Database Button]
3. Name it: "SDD Backlog"

[Setup Database Screenshot]
```

### Localization

**en.yml**:

```yaml
commands:
  gates:
    title: "Manage Approvals"
    description: "Handle 4-gate approval system"
    options:
      list: "List all gates"
      approve: "Approve a spec"
```

**es.yml**:

```yaml
commands:
  gates:
    title: "Gestionar Aprobaciones"
    description: "Sistema de 4 puertas de aprobación"
    options:
      list: "Listar todas las puertas"
      approve: "Aprobar una spec"
```

---

## Testing Guidelines

### Manual Testing

1. **Fresh Install**

   ```bash
   speckit uninstall sdd-scrum
   speckit install sdd-scrum --local
   ```

2. **All Profiles**
   - Test with startup-2person.yml
   - Test with startup-5person.yml
   - Test with metrics-driven.yml

3. **All Commands**

   ```bash
   speckit constitution-scrum
   speckit gates --help
   speckit backlog --help
   speckit boundaries --help
   speckit waves --help
   speckit sprint-sync --help
   speckit anti-pattern-check --help
   ```

4. **Notion Integration** (if touched)
   - Test API calls
   - Test bidirectional sync
   - Test conflict resolution

### What to Test

- ✅ Command runs without errors
- ✅ Output matches expected format
- ✅ Artifacts created correctly
- ✅ Locale strings display properly
- ✅ Interactive prompts work
- ✅ Integrations don't break existing features

---

## Commit Message Guidelines

Use clear, concise commit messages:

```
type(scope): subject

body (optional)

footer (optional)
```

**Types**:

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `refactor`: Code restructuring
- `test`: Test additions

**Examples**:

```
feat(gates): add parallel Gate 2 review option
fix(backlog): resolve Notion sync conflict
docs(setup): clarify 2-person profile SLAs
refactor(prompts): extract common validation
```

---

## Release Process

(For Maintainers)

1. **Merge PRs** to `main` branch
2. **Update CHANGELOG.md**: Move [Unreleased] to [X.Y.Z]
3. **Bump version** in EXTENSION.yaml
4. **Create Git tag**: `git tag v1.0.1`
5. **Push**: `git push --tags`
6. **Publish** to Spec-Kit community catalog

---

## Questions?

- Check existing issues/discussions
- Create a new discussion
- Email: [maintainer email]

---

## Recognition

Contributors will be:

- Added to CONTRIBUTORS.md
- Mentioned in CHANGELOG.md
- Credited in release notes

Thank you for making SDD-SCRUM better! 🚀
