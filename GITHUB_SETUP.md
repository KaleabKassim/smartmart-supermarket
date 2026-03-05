# 🚀 Quick GitHub Setup Guide

## Step-by-Step Instructions to Push to GitHub

### 1️⃣ Open Terminal/Command Prompt
Navigate to your project folder:
```bash
cd path/to/smartmart-supermarket
```

### 2️⃣ Check if Git is Installed
```bash
git --version
```
If not installed, download from: https://git-scm.com/downloads

### 3️⃣ Initialize Git (if not already done)
```bash
git init
```

### 4️⃣ Configure Git (First time only)
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### 5️⃣ Check Current Status
```bash
git status
```
This shows all files that will be committed.

### 6️⃣ Add All Files
```bash
git add .
```

### 7️⃣ Create Your First Commit
```bash
git commit -m "Initial commit: SmartMart Supermarket - Full-stack e-commerce website"
```

### 8️⃣ Create GitHub Repository
1. Go to: https://github.com/new
2. Fill in:
   - **Repository name**: `smartmart-supermarket`
   - **Description**: `A modern, responsive e-commerce supermarket website with Node.js backend, SQLite database, user authentication, and admin panel`
   - **Visibility**: Choose Public or Private
   - **DO NOT** check any boxes (no README, .gitignore, or license)
3. Click **"Create repository"**

Your repository will be at: **https://github.com/KaleabKassim/smartmart-supermarket**
3. Click **"Create repository"**

### 9️⃣ Connect Local Repository to GitHub
Copy the commands from GitHub (they look like this):

**Option A: HTTPS (Easier for beginners)**
```bash
git remote add origin https://github.com/KaleabKassim/smartmart-supermarket.git
git branch -M main
git push -u origin main
```

**Option B: SSH (More secure, no password needed)**
```bash
git remote add origin git@github.com:KaleabKassim/smartmart-supermarket.git
git branch -M main
git push -u origin main
```

### 🔟 Enter Credentials (HTTPS only)
If using HTTPS, you'll be asked for:
- **Username**: Your GitHub username
- **Password**: Use a Personal Access Token (not your GitHub password)

#### How to Create Personal Access Token:
1. Go to: https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Give it a name: "SmartMart Deployment"
4. Select scopes: Check **"repo"**
5. Click "Generate token"
6. **COPY THE TOKEN** (you won't see it again!)
7. Use this token as your password when pushing

### ✅ Verify Upload
1. Go to your GitHub repository URL: **https://github.com/KaleabKassim/smartmart-supermarket**
2. Refresh the page
3. You should see all your files!

---

## 🔄 Making Updates After Initial Push

Whenever you make changes:

```bash
# 1. Check what changed
git status

# 2. Add changed files
git add .

# 3. Commit with a message
git commit -m "Description of what you changed"

# 4. Push to GitHub
git push
```

---

## 🎯 Quick Commands Reference

```bash
# See current status
git status

# Add all files
git add .

# Add specific file
git add filename.js

# Commit changes
git commit -m "Your message here"

# Push to GitHub
git push

# Pull latest changes
git pull

# View commit history
git log

# View remote repository
git remote -v

# Create new branch
git checkout -b feature-name

# Switch branches
git checkout main
```

---

## 🆘 Common Issues & Solutions

### Issue: "fatal: not a git repository"
**Solution:**
```bash
git init
```

### Issue: "remote origin already exists"
**Solution:**
```bash
git remote remove origin
git remote add origin https://github.com/KaleabKassim/smartmart-supermarket.git
```

### Issue: "failed to push some refs"
**Solution:**
```bash
git pull origin main --rebase
git push origin main
```

### Issue: "Permission denied (publickey)"
**Solution:** Use HTTPS instead of SSH, or set up SSH keys:
```bash
# Generate SSH key
ssh-keygen -t ed25519 -C "your.email@example.com"

# Copy public key
cat ~/.ssh/id_ed25519.pub

# Add to GitHub: Settings → SSH and GPG keys → New SSH key
```

### Issue: Authentication failed (HTTPS)
**Solution:** Use Personal Access Token instead of password
- Create token at: https://github.com/settings/tokens
- Use token as password when prompted

---

## 📋 Pre-Push Checklist

Before pushing to GitHub, make sure:
- [ ] `.gitignore` file is present (already created)
- [ ] No sensitive data in code (passwords, API keys)
- [ ] `README.md` is complete and informative
- [ ] All files are saved
- [ ] Code is tested and working
- [ ] Environment variables are in `.env` (not committed)

---

## 🌟 After Pushing to GitHub

### Make Your Repository Look Professional:

1. **Add Topics/Tags**
   - Go to repository → About (gear icon)
   - Add topics: `nodejs`, `express`, `sqlite`, `ecommerce`, `supermarket`, `javascript`, `html`, `css`

2. **Add Repository Description**
   - "A modern, responsive e-commerce supermarket website with Node.js backend, SQLite database, user authentication, and admin panel"

3. **Add Website URL** (if deployed)
   - Add your deployment URL in the About section

4. **Enable GitHub Pages** (for documentation)
   - Settings → Pages → Deploy from branch → main

5. **Add License**
   - Add file → Create new file → Name it `LICENSE`
   - Choose MIT License (most common for open source)

---

## 🎉 Success!

Your SmartMart Supermarket project is now on GitHub! 

**Share your repository:**
```
https://github.com/KaleabKassim/smartmart-supermarket
```

**Next Steps:**
- ⭐ Star your own repository
- 📝 Update README with screenshots
- 🚀 Deploy to production (see DEPLOYMENT.md)
- 🔗 Share with others!

---

Need help? Check:
- GitHub Docs: https://docs.github.com
- Git Cheat Sheet: https://education.github.com/git-cheat-sheet-education.pdf