#!/bin/bash

# 🚀 Deploy Script - Shopee Affiliate Website

echo "🚀 Starting deployment process..."
echo ""

# Check if git is initialized
if [ ! -d .git ]; then
    echo "📦 Initializing git repository..."
    git init
    echo "✅ Git initialized"
fi

# Add all files
echo "📝 Adding files to git..."
git add .

# Commit
echo "💾 Committing changes..."
read -p "Enter commit message (default: 'Update website'): " commit_msg
commit_msg=${commit_msg:-"Update website"}
git commit -m "$commit_msg"

# Check if remote exists
if ! git remote | grep -q origin; then
    echo ""
    echo "🔗 No remote repository found!"
    echo "Please create a GitHub repository first, then run:"
    echo "git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git"
    echo "git push -u origin main"
    exit 1
fi

# Push to GitHub
echo "⬆️  Pushing to GitHub..."
git push

echo ""
echo "✅ Code pushed to GitHub!"
echo ""
echo "📱 Next steps:"
echo "1. Go to https://vercel.com"
echo "2. Import your GitHub repository"
echo "3. Add environment variables from .env file"
echo "4. Deploy!"
echo ""
echo "🎉 Your website will be live in 2-3 minutes!"
