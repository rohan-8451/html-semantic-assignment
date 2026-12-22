# Day 5 – Git & GitHub Workflow (`Week-1-Cynaris`)

## Overview
This folder contains the **Day 5** practical assignment for Week 1 of the internship: **Git & GitHub Version Control, Branching, Commits, Pull Requests, and Conflict Resolution**.

## Folder Structure
```text
Day-5/
├── README.md
├── git-workflow-demo.md
├── merge-conflict-guide.md
└── screenshots/
```

## Key Objectives Completed

### 1. Repository & Remote Inspection
- Verified that `C:\Users\ROHAN\OneDrive\Desktop\Earthquake dashboard` is **not** a Git repository (no `.git` folder at that level).
- Verified the actual Git repository root at `C:\Users\ROHAN\OneDrive\Desktop\Earthquake dashboard\html-semantic-assignment`, connected to:
  - **Remote (`origin`)**: `https://github.com/rohan-8451/html-semantic-assignment.git`
  - **Base branch**: `main` (original Day 1 commits `f01fd75`, `7a05ace`, `3e73710` preserved)
  - **Working branch**: `week-1-all-days`

### 2. Branching & Commit Conventions
All Week 1 assignments are committed onto the `week-1-all-days` feature branch using clean, descriptive commit messages without overwriting `main`:
- `feat: add week 1 day 1 html5 semantics`
- `feat: add week 1 day 2 css flexbox and grid`
- `feat: add week 1 day 3 javascript es6 basics`
- `feat: add week 1 day 4 responsive design`
- `feat: add week 1 day 5 git and github workflow`
- `docs: update week 1 internship readme`

### 3. Pull Request Workflow
- Pushed `week-1-all-days` to `origin/week-1-all-days` using authenticated HTTPS credentials.
- Opened **Pull Request #1** (`main` ← `week-1-all-days`) on GitHub:
  `https://github.com/rohan-8451/html-semantic-assignment/pull/1`

### 4. Detailed Guides Included
- [git-workflow-demo.md](git-workflow-demo.md) – Step-by-step Git commands and recorded verification outputs from this repository.
- [merge-conflict-guide.md](merge-conflict-guide.md) – Practical walkthrough of preventing and resolving Git merge conflicts safely.
