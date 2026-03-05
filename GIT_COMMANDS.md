# Git Commands Quick Reference

## 🚀 First Time Setup

```bash
# Initialize repository
git init

# Configure your identity
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Check configuration
git config --list
```

## 📤 Push to GitHub (First Time)

```bash
# Add all files
git add .

# Create first commit
git commit -m "Initial commit: SmartMart Supermarket"

# Connect to GitHub (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/smartmart-supermarket.git

# Set main branch
git branch -M main

# Push to GitHub
git push -u origin main
```

## 🔄 Daily Workflow

```bash
# Check status
git status

# Add all changed files
git add .

# Or add specific file
git add filename.js

# Commit changes
git commit -m "Description of changes"

# Push to GitHub
git push
```

## 📥 Pull Latest Changes

```bash
# Pull from GitHub
git pull

# Or pull with rebase
git pull --rebase
```

## 🌿 Branching

```bash
# Create new branch
git checkout -b feature-name

# Switch to existing branch
git checkout main

# List all branches
git branch

# Delete branch
git branch -d feature-name

# Push branch to GitHub
git push origin feature-name
```

## 🔍 Viewing History

```bash
# View commit history
git log

# View compact history
git log --oneline

# View last 5 commits
git log -5

# View changes in a file
git log -p filename.js
```

## ↩️ Undoing Changes

```bash
# Discard changes in working directory
git checkout -- filename.js

# Unstage file (keep changes)
git reset HEAD filename.js

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1

# Revert a commit (creates new commit)
git revert commit-hash
```

## 🔗 Remote Management

```bash
# View remote repositories
git remote -v

# Add remote
git remote add origin URL

# Change remote URL
git remote set-url origin NEW_URL

# Remove remote
git remote remove origin
```

## 🏷️ Tagging

```bash
# Create tag
git tag v1.0.0

# Create annotated tag
git tag -a v1.0.0 -m "Version 1.0.0"

# Push tags to GitHub
git push --tags

# List tags
git tag

# Delete tag
git tag -d v1.0.0
```

## 🔀 Merging

```bash
# Merge branch into current branch
git merge feature-name

# Abort merge
git merge --abort
```

## 🗑️ Cleaning

```bash
# Remove untracked files (dry run)
git clean -n

# Remove untracked files
git clean -f

# Remove untracked files and directories
git clean -fd
```

## 📊 Comparing Changes

```bash
# Show unstaged changes
git diff

# Show staged changes
git diff --staged

# Compare branches
git diff main feature-name

# Compare commits
git diff commit1 commit2
```

## 🔐 Authentication

### Using Personal Access Token (HTTPS)

1. Create token at: https://github.com/settings/tokens
2. Select scopes: `repo`
3. Use token as password when pushing

### Using SSH

```bash
# Generate SSH key
ssh-keygen -t ed25519 -C "your.email@example.com"

# Copy public key
cat ~/.ssh/id_ed25519.pub

# Add to GitHub: Settings → SSH and GPG keys

# Test connection
ssh -T git@github.com

# Use SSH URL
git remote set-url origin git@github.com:USERNAME/REPO.git
```

## 🆘 Common Issues

### "fatal: not a git repository"
```bash
git init
```

### "remote origin already exists"
```bash
git remote remove origin
git remote add origin URL
```

### "failed to push some refs"
```bash
git pull origin main --rebase
git push origin main
```

### "Permission denied (publickey)"
```bash
# Use HTTPS instead
git remote set-url origin https://github.com/USERNAME/REPO.git
```

### Merge conflicts
```bash
# 1. Open conflicted files
# 2. Resolve conflicts manually
# 3. Add resolved files
git add .
# 4. Complete merge
git commit
```

## 📝 Commit Message Best Practices

```bash
# Format
git commit -m "Type: Brief description"

# Types:
feat:     New feature
fix:      Bug fix
docs:     Documentation changes
style:    Code style (formatting, semicolons)
refactor: Code refactoring
test:     Adding tests
chore:    Maintenance tasks

# Examples:
git commit -m "feat: Add dark mode toggle"
git commit -m "fix: Resolve cart calculation bug"
git commit -m "docs: Update README with setup instructions"
```

## 🎯 Useful Aliases

Add to `~/.gitconfig`:

```ini
[alias]
    st = status
    co = checkout
    br = branch
    ci = commit
    unstage = reset HEAD --
    last = log -1 HEAD
    visual = log --oneline --graph --decorate --all
```

Usage:
```bash
git st        # Instead of git status
git co main   # Instead of git checkout main
git visual    # Pretty commit graph
```

## 📚 Resources

- [Git Documentation](https://git-scm.com/doc)
- [GitHub Guides](https://guides.github.com)
- [Git Cheat Sheet](https://education.github.com/git-cheat-sheet-education.pdf)
- [Interactive Git Tutorial](https://learngitbranching.js.org)

---

**Quick Reference Card**

```bash
# Setup
git init
git config --global user.name "Name"
git config --global user.email "email"

# Daily workflow
git status
git add .
git commit -m "message"
git push

# Branching
git checkout -b branch-name
git checkout main
git merge branch-name

# Remote
git remote add origin URL
git push -u origin main
git pull

# Undo
git reset HEAD file
git checkout -- file
git reset --soft HEAD~1
```