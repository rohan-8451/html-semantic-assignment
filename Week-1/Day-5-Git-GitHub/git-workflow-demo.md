# Git & GitHub Workflow Demonstration

This document records the actual Git inspection, branching, committing, pushing, and verification workflow used for the **Week-1-Cynaris** internship repository.

## 1. Verify Local Directory & Git Repository Root

Before running Git commands, confirm which directory actually contains `.git`:

```powershell
# Confirm parent project folder is NOT a Git repo
Test-Path "C:\Users\ROHAN\OneDrive\Desktop\Earthquake dashboard\.git"   # False

# Inspect the cloned Git repository root
cd "C:\Users\ROHAN\OneDrive\Desktop\Earthquake dashboard\html-semantic-assignment"
git status
git remote -v
git branch -a
```

### Observed Output Summary
```text
origin  https://github.com/rohan-8451/html-semantic-assignment.git (fetch)
origin  https://github.com/rohan-8451/html-semantic-assignment.git (push)

  main
* week-1-all-days
  remotes/origin/HEAD -> origin/main
  remotes/origin/main
  remotes/origin/week-1-all-days
```

## 2. Preserve History & Work on a Feature Branch

Instead of committing directly to `main`, create a feature branch from `main`:

```powershell
git checkout -b week-1-all-days
```

Check existing history on `main` to confirm previous Day 1 commits remain intact:

```powershell
git log --oneline -n 10
```

Original `main` commits preserved:
- `3e73710 Add assignment screenshots`
- `7a05ace Add semantic HTML index.html`
- `f01fd75 Initial commit`

## 3. Stage, Compare, and Commit Changes Cleanly

Stage one logical unit of work at a time and review before committing:

```powershell
git status
git diff --cached --stat
git add Week-1/Day-5-Git-GitHub/
git commit -m "feat: add week 1 day 5 git and github workflow"
```

## 4. Push & Verify on Remote GitHub

Push the branch safely without `--force` and verify remote refs:

```powershell
git push -u origin week-1-all-days
git ls-remote https://github.com/rohan-8451/html-semantic-assignment.git
```

## 5. Pull Request Verification

- **Repository**: `https://github.com/rohan-8451/html-semantic-assignment`
- **Pull Request #1**: `https://github.com/rohan-8451/html-semantic-assignment/pull/1`
- **Base Branch**: `main`
- **Compare Branch**: `week-1-all-days`
