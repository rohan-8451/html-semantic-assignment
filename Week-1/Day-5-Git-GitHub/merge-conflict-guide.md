# Merge Conflict Prevention & Resolution Guide

## 1. Why Merge Conflicts Happen
A merge conflict occurs when two branches (for example, `main` and `feature/update-readme`) modify the **same lines** of the **same file**, or when one branch deletes a file that another branch edited. Git pauses the merge so a developer can choose the correct final content.

## 2. Example Scenario
Suppose `main` updates line 3 of `README.md`, while your feature branch also modifies line 3 of `README.md`:

```powershell
git checkout week-1-all-days
git fetch origin
git merge origin/main
```

If both edited the same lines, Git prints:
```text
Auto-merging README.md
CONFLICT (content): Merge conflict in README.md
Automatic merge failed; fix conflicts and then commit the result.
```

## 3. Step-by-Step Resolution

### Step 1: Identify Conflicted Files
```powershell
git status
```
Look under **`Unmerged paths:`** (`both modified: README.md`).

### Step 2: Inspect Conflict Markers
Inside `README.md`, Git marks the competing sections like this:
```markdown
<<<<<<< HEAD
Current branch content (week-1-all-days)
=======
Incoming branch content (origin/main)
>>>>>>> origin/main
```

### Step 3: Edit & Keep the Correct Version
Choose one side or combine both cleanly, and **remove all conflict markers** (`<<<<<<<`, `=======`, `>>>>>>>`):
```markdown
Combined and verified Week 1 documentation
```

### Step 4: Stage and Complete the Merge Commit
```powershell
git add README.md
git status
git commit -m "chore: resolve merge conflict in README.md"
git push origin week-1-all-days
```

## 4. Best Practices to Prevent Conflicts
1. Always run `git fetch origin` and sync with `main` before starting new work.
2. Keep each day's deliverables inside its own dedicated directory (`Day-1-...` through `Day-5-...`).
3. Make small, focused commits and open Pull Requests promptly.
4. Never use `git push --force` on shared branches.
