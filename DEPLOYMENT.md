# Deployment Guide - SmartMart Supermarket

## 📦 Pushing to GitHub

### Prerequisites
- Git installed on your computer
- GitHub account created
- Repository created on GitHub (optional - can be created during push)

### Step 1: Initialize Git Repository (if not already done)
```bash
git init
```

### Step 2: Configure Git (First time only)
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### Step 3: Add All Files
```bash
git add .
```

### Step 4: Create Initial Commit
```bash
git commit -m "Initial commit: SmartMart Supermarket - Complete e-commerce website with backend"
```

### Step 5: Create GitHub Repository
1. Go to https://github.com/new
2. Repository name: `smartmart-supermarket` (or your preferred name)
3. Description: "A modern, responsive e-commerce supermarket website with user authentication, admin panel, and database integration"
4. Choose Public or Private
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

### Step 6: Connect to GitHub Repository
Replace `YOUR_USERNAME` with your GitHub username:
```bash
git remote add origin https://github.com/YOUR_USERNAME/smartmart-supermarket.git
```

### Step 7: Push to GitHub
```bash
git branch -M main
git push -u origin main
```

### Alternative: Using SSH (Recommended for frequent pushes)
```bash
# First, set up SSH key (one-time setup)
ssh-keygen -t ed25519 -C "your.email@example.com"

# Add SSH key to GitHub (copy the public key)
cat ~/.ssh/id_ed25519.pub

# Then use SSH URL instead
git remote add origin git@github.com:YOUR_USERNAME/smartmart-supermarket.git
git branch -M main
git push -u origin main
```

## 🔄 Future Updates

After making changes to your code:

```bash
# Check what files changed
git status

# Add specific files
git add filename.js

# Or add all changed files
git add .

# Commit with a descriptive message
git commit -m "Add feature: description of what you changed"

# Push to GitHub
git push
```

## 📝 Commit Message Best Practices

Use clear, descriptive commit messages:

```bash
# Good examples:
git commit -m "Add dark mode toggle functionality"
git commit -m "Fix: Category navigation on home page"
git commit -m "Update: Replace emojis with real product images"
git commit -m "Refactor: Improve cart performance"
git commit -m "Docs: Update README with installation instructions"

# Categories:
# feat: New feature
# fix: Bug fix
# docs: Documentation changes
# style: Code style changes (formatting)
# refactor: Code refactoring
# test: Adding tests
# chore: Maintenance tasks
```

## 🌐 Deploying to Production

### Option 1: Heroku (Free Tier Available)

1. **Install Heroku CLI**
   ```bash
   # Download from https://devcenter.heroku.com/articles/heroku-cli
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create Heroku App**
   ```bash
   heroku create smartmart-supermarket
   ```

4. **Add Procfile**
   Create a file named `Procfile` (no extension):
   ```
   web: node server.js
   ```

5. **Deploy**
   ```bash
   git push heroku main
   ```

6. **Open Your App**
   ```bash
   heroku open
   ```

### Option 2: Vercel (Recommended for Node.js)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow the prompts** and your app will be deployed!

### Option 3: Railway (Easy & Free)

1. Go to https://railway.app
2. Sign up with GitHub
3. Click "New Project"
4. Select "Deploy from GitHub repo"
5. Choose your repository
6. Railway will auto-detect Node.js and deploy!

### Option 4: Render (Free Tier)

1. Go to https://render.com
2. Sign up with GitHub
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Configure:
   - Build Command: `npm install`
   - Start Command: `npm start`
6. Click "Create Web Service"

### Option 5: DigitalOcean App Platform

1. Go to https://cloud.digitalocean.com/apps
2. Click "Create App"
3. Connect GitHub repository
4. Configure build settings
5. Deploy!

## 🔒 Environment Variables for Production

When deploying, set these environment variables:

```bash
NODE_ENV=production
PORT=3000
JWT_SECRET=your-super-secret-production-key-change-this
CORS_ORIGIN=https://your-domain.com
```

### Setting Environment Variables:

**Heroku:**
```bash
heroku config:set JWT_SECRET=your-secret-key
heroku config:set NODE_ENV=production
```

**Vercel:**
```bash
vercel env add JWT_SECRET
vercel env add NODE_ENV
```

**Railway/Render:**
- Use the web dashboard to add environment variables

## 📊 Database in Production

### SQLite (Current Setup)
- Works for small to medium traffic
- File-based, easy to deploy
- Included in your deployment

### Upgrading to PostgreSQL (For Production)
If you need better performance:

1. **Install PostgreSQL adapter**
   ```bash
   npm install pg
   ```

2. **Update database connection** in `database/connection.js`

3. **Use hosted PostgreSQL**:
   - Heroku Postgres (Free tier available)
   - Railway Postgres
   - Supabase (Free tier)
   - ElephantSQL (Free tier)

## 🚀 Quick Deploy Commands

```bash
# Complete deployment workflow
git add .
git commit -m "Deploy: Ready for production"
git push origin main

# If using Heroku
git push heroku main

# If using Vercel
vercel --prod
```

## 📱 Testing Your Deployment

After deployment, test these features:
- [ ] Home page loads correctly
- [ ] Products page displays all items
- [ ] Category filtering works
- [ ] Add to cart functionality
- [ ] User registration/login
- [ ] Admin login and dashboard
- [ ] Dark mode toggle
- [ ] Mobile responsiveness

## 🔧 Troubleshooting

### Port Issues
Make sure your server uses `process.env.PORT`:
```javascript
const PORT = process.env.PORT || 3000;
```

### Database Path Issues
Use relative paths for SQLite:
```javascript
const dbPath = path.join(__dirname, 'database', 'smartmart.db');
```

### CORS Issues
Update CORS origin for your domain:
```javascript
app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000'
}));
```

## 📞 Support

If you encounter issues:
1. Check deployment logs
2. Verify environment variables
3. Test locally first with `npm start`
4. Check GitHub Issues for similar problems

---

**Happy Deploying! 🚀**