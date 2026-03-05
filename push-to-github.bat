@echo off
echo ========================================
echo SmartMart Supermarket - GitHub Setup
echo ========================================
echo.

REM Check if git is installed
git --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Git is not installed!
    echo Please download and install Git from: https://git-scm.com/downloads
    pause
    exit /b 1
)

echo Git is installed. Proceeding...
echo.

REM Check if already initialized
if not exist .git (
    echo Initializing Git repository...
    git init
    echo.
)

REM Check if user is configured
git config user.name >nul 2>&1
if errorlevel 1 (
    echo.
    echo Git user not configured. Please enter your details:
    set /p username="Enter your name: "
    set /p email="Enter your email: "
    git config --global user.name "%username%"
    git config --global user.email "%email%"
    echo Configuration saved!
    echo.
)

echo Current Git Status:
echo -------------------
git status
echo.

echo Adding all files...
git add .
echo.

echo Creating commit...
set /p commit_message="Enter commit message (or press Enter for default): "
if "%commit_message%"=="" (
    set commit_message=Initial commit: SmartMart Supermarket - Full-stack e-commerce website
)
git commit -m "%commit_message%"
echo.

echo.
echo ========================================
echo IMPORTANT: Create GitHub Repository
echo ========================================
echo.
echo 1. Go to: https://github.com/new
echo 2. Repository name: smartmart-supermarket
echo 3. Description: A modern e-commerce supermarket website
echo 4. Choose Public or Private
echo 5. DO NOT initialize with README, .gitignore, or license
echo 6. Click "Create repository"
echo.
echo Your repository will be at:
echo https://github.com/KaleabKassim/smartmart-supermarket
echo.
pause

echo.
set /p github_username="Enter your GitHub username (default: KaleabKassim): "
if "%github_username%"=="" (
    set github_username=KaleabKassim
)
set /p repo_name="Enter repository name (default: smartmart-supermarket): "
if "%repo_name%"=="" (
    set repo_name=smartmart-supermarket
)

echo.
echo Choose connection method:
echo 1. HTTPS (easier, requires token)
echo 2. SSH (more secure, requires SSH key setup)
set /p connection_type="Enter choice (1 or 2): "

if "%connection_type%"=="2" (
    set remote_url=git@github.com:%github_username%/%repo_name%.git
) else (
    set remote_url=https://github.com/%github_username%/%repo_name%.git
)

echo.
echo Connecting to GitHub repository...
git remote remove origin >nul 2>&1
git remote add origin %remote_url%
echo.

echo Setting main branch...
git branch -M main
echo.

echo Pushing to GitHub...
echo.
echo NOTE: If using HTTPS, you'll need a Personal Access Token
echo Create one at: https://github.com/settings/tokens
echo.
git push -u origin main

if errorlevel 1 (
    echo.
    echo ========================================
    echo Push failed! Common solutions:
    echo ========================================
    echo.
    echo 1. If authentication failed:
    echo    - Use Personal Access Token instead of password
    echo    - Create at: https://github.com/settings/tokens
    echo.
    echo 2. If repository doesn't exist:
    echo    - Make sure you created the repository on GitHub
    echo    - Check the repository name is correct
    echo.
    echo 3. If permission denied:
    echo    - Check your GitHub username
    echo    - Verify repository access
    echo.
    pause
    exit /b 1
)

echo.
echo ========================================
echo SUCCESS! Your code is now on GitHub!
echo ========================================
echo.
echo Repository URL:
echo https://github.com/%github_username%/%repo_name%
echo.
echo Next steps:
echo - Visit your repository on GitHub
echo - Add topics/tags to make it discoverable
echo - Deploy to production (see DEPLOYMENT.md)
echo.
pause