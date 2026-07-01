@echo off
title X Client - Web Deployer
echo ============================================
echo    Deploy Web App to Vercel (FREE)
echo ============================================
echo.
echo This will deploy your Twitter web app to Vercel
echo so you can use it from ANY browser, ANYWHERE.
echo No server needed on your PC.
echo.

where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js required: https://nodejs.org/
    pause
    exit /b 1
)
echo [OK] Node.js found

cd /d "%~dp0"
echo [OK] In project directory

echo.
echo [STEP 1/2] Installing Vercel CLI...
call npm install -g vercel
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Install failed
    pause
    exit /b 1
)
echo [OK] Vercel CLI installed

echo.
echo [STEP 2/2] Deploying to Vercel...
echo You'll need to login with GitHub or email (free).
echo.
echo Your app will be live at: https://x-client.vercel.app
echo.
pause

vercel --prod

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ============================================
    echo    DEPLOYED SUCCESSFULLY!
    echo ============================================
    echo.
    echo Your web app is live! Open it on any device.
    echo Go to Settings -^> paste your Twitter cookies
    echo and start using all 27 features immediately.
    echo.
) else (
    echo.
    echo [ERROR] Deploy failed.
    echo Try: npx vercel --prod
)

pause
