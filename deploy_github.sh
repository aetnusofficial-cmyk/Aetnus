#!/bin/bash

# ==========================================
# Aetnus Website - GitHub Deployment Script
# ==========================================

echo "🚀 Starting Git initialization for Aetnus Website..."

# 1. Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Error: git is not installed. Please install git first."
    exit 1
fi

# 2. Initialize Git repository if not already initialized
if [ ! -d ".git" ]; then
    git init
    echo "✅ Initialized empty Git repository."
else
    echo "ℹ️ Git repository already initialized."
fi

# 3. Add all files
git add .
echo "✅ Added all project files to staging area."

# 4. Commit changes
COMMIT_MSG="feat: complete aetnus website multi-language v1.0"
git commit -m "$COMMIT_MSG"
echo "✅ Committed changes with message: '$COMMIT_MSG'"

# 5. Rename default branch to main (standard practice)
git branch -M main

echo ""
echo "=========================================="
echo "🎉 Local repository is ready!"
echo "=========================================="
echo ""
echo "To push this to your GitHub account, please follow these 2 steps:"
echo ""
echo "1. Go to https://github.com/new and create a new repository named 'aetnus-website'"
echo "2. Copy the 'git remote add origin' command from GitHub and run it in your terminal, for example:"
echo "   git remote add origin https://github.com/YOUR_USERNAME/aetnus-website.git"
echo "3. Finally, push the code by running:"
echo "   git push -u origin main"
echo ""
echo "Then, log into Vercel (https://vercel.com/new), select this GitHub repository, and click 'Deploy'."
