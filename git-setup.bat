@echo off
echo ========================================
echo   GIT SETUP - SHOPEE AFFILIATE WEBSITE
echo ========================================
echo.

echo [1/5] Khoi tao Git...
git init
if %errorlevel% neq 0 (
    echo ERROR: Git init failed!
    pause
    exit /b 1
)
echo OK!
echo.

echo [2/5] Them tat ca files...
git add .
if %errorlevel% neq 0 (
    echo ERROR: Git add failed!
    pause
    exit /b 1
)
echo OK!
echo.

echo [3/5] Commit...
git commit -m "Initial commit - Shopee Affiliate Website"
if %errorlevel% neq 0 (
    echo ERROR: Git commit failed!
    pause
    exit /b 1
)
echo OK!
echo.

echo [4/5] Doi branch thanh main...
git branch -M main
if %errorlevel% neq 0 (
    echo ERROR: Git branch failed!
    pause
    exit /b 1
)
echo OK!
echo.

echo ========================================
echo   THANH CONG!
echo ========================================
echo.
echo Buoc tiep theo:
echo 1. Tao repo tren GitHub: https://github.com/new
echo 2. Copy URL repo (vi du: https://github.com/USERNAME/shopee-affiliate.git)
echo 3. Chay lenh:
echo    git remote add origin YOUR_REPO_URL
echo    git push -u origin main
echo.
pause
