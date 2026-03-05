#!/bin/bash

echo "========================================"
echo "SmartMart Supermarket - GitHub Setup"
echo "========================================"
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "ERROR: Git is not installed!"
    echo "Please install Git:"
    echo "  macOS: brew install git"
    echo "  Linux: sudo apt-get install git"
    exit 1
fi

echo "Git is installed. Proceeding..."
echo ""

# Check if already initialized
if [ ! -d .git ]; then
    echo "Initializing Git repository..."
    git init
    echo ""
fi

# Check if user is configured
if ! git config user.name &> /dev/null; then
    echo ""
    echo "Git user not configured. Please enter your details:"
    read -p "Enter your name: " username
    read -p "Enter your email: " email
    git config --global user.name "$username"
    git config --global user.email "$email"
    echo "Configuration saved!"
    echo ""
fi

echo "Current Git Status:"
echo "-------------------"
git status
echo ""

echo "Adding all files..."
git add .
echo ""

echo "Creating commit..."
read -p "Enter commit message (or press Enter for default): " commit_message
if [ -z "$commit_message" ]; then
    commit_message="Initial commit: SmartMart Supermarket - Full-stack e-commerce website"
fi
git commit -m "$commit_message"
echo ""

echo ""
echo "========================================"
echo "IMPORTANT: Create GitHub Repository"
echo "========================================"
echo ""
echo "1. Go to: https://github.com/new"
echo "2. Repository name: smartmart-supermarket"
echo "3. Description: A modern e-commerce supermarket website"
echo "4. Choose Public or Private"
echo "5. DO NOT initialize with README, .gitignore, or license"
echo "6. Click 'Create repository'"
echo ""
echo "Your repository will be at:"
echo "https://github.com/KaleabKassim/smartmart-supermarket"
echo ""
read -p "Press Enter when you've created the repository..."

echo ""
read -p "Enter your GitHub username (default: KaleabKassim): " github_username
github_username=${github_username:-KaleabKassim}
read -p "Enter repository name (default: smartmart-supermarket): " repo_name
repo_name=${repo_name:-smartmart-supermarket}

echo ""
echo "Choose connection method:"
echo "1. HTTPS (easier, requires token)"
echo "2. SSH (more secure, requires SSH key setup)"
read -p "Enter choice (1 or 2): " connection_type

if [ "$connection_type" = "2" ]; then
    remote_url="git@github.com:$github_username/$repo_name.git"
else
    remote_url="https://github.com/$github_username/$repo_name.git"
fi

echo ""
echo "Connecting to GitHub repository..."
git remote remove origin 2>/dev/null
git remote add origin "$remote_url"
echo ""

echo "Setting main branch..."
git branch -M main
echo ""

echo "Pushing to GitHub..."
echo ""
if [ "$connection_type" = "1" ]; then
    echo "NOTE: If using HTTPS, you'll need a Personal Access Token"
    echo "Create one at: https://github.com/settings/tokens"
    echo ""
fi

if git push -u origin main; then
    echo ""
    echo "========================================"
    echo "SUCCESS! Your code is now on GitHub!"
    echo "========================================"
    echo ""
    echo "Repository URL:"
    echo "https://github.com/$github_username/$repo_name"
    echo ""
    echo "Next steps:"
    echo "- Visit your repository on GitHub"
    echo "- Add topics/tags to make it discoverable"
    echo "- Deploy to production (see DEPLOYMENT.md)"
    echo ""
else
    echo ""
    echo "========================================"
    echo "Push failed! Common solutions:"
    echo "========================================"
    echo ""
    echo "1. If authentication failed:"
    echo "   - Use Personal Access Token instead of password"
    echo "   - Create at: https://github.com/settings/tokens"
    echo ""
    echo "2. If repository doesn't exist:"
    echo "   - Make sure you created the repository on GitHub"
    echo "   - Check the repository name is correct"
    echo ""
    echo "3. If permission denied:"
    echo "   - Check your GitHub username"
    echo "   - Verify repository access"
    echo ""
    exit 1
fi