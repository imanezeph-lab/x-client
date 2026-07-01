@echo off
title X Client - IPA Builder
echo ============================================
echo    X Client - iOS IPA Builder
echo    Double-click to build your IPA
echo ============================================
echo.

REM Check for Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed!
    echo Download it from: https://nodejs.org/
    pause
    exit /b 1
)
echo [OK] Node.js found

REM Check for npm
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] npm is not found!
    pause
    exit /b 1
)
echo [OK] npm found

REM Navigate to mobile app
cd /d "%~dp0apps\mobile"
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Could not find apps\mobile directory
    pause
    exit /b 1
)
echo [OK] Found mobile app directory

REM Install dependencies
echo.
echo [STEP 1/4] Installing dependencies...
call npm install --legacy-peer-deps
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] npm install failed
    pause
    exit /b 1
)
echo [OK] Dependencies installed

REM Install EAS CLI
echo.
echo [STEP 2/4] Installing EAS CLI...
call npm install -g eas-cli
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] EAS CLI install failed
    pause
    exit /b 1
)
echo [OK] EAS CLI installed

REM Login to Expo
echo.
echo [STEP 3/4] Login to Expo
echo You need a free Expo account (expo.dev/signup)
echo.
eas login
if %ERRORLEVEL% NEQ 0 (
    echo [WARN] Login failed or cancelled. You can run 'eas login' manually.
)

REM Check Apple Developer setup
echo.
echo [CHECK] Apple Developer account...
echo.
echo Make sure you have accepted the free Apple Developer agreement:
echo 1. On your iPhone, open the Apple Developer app from App Store
echo 2. Sign in with your Apple ID
echo 3. Accept the Free Agreement if prompted
echo.
echo Press any key to continue to build...
pause >nul

REM Build the IPA
echo.
echo [STEP 4/4] Building IPA...
echo This takes 5-10 minutes. Expo builds it in the cloud.
echo You'll be prompted for your Apple ID for code signing.
echo.
echo IMPORTANT: A free Apple ID works for sideloading!
echo The IPA will be available to download when complete.
echo.
echo Press any key to start the build...
pause >nul

eas build --platform ios --profile sideload --clear-cache

echo.
if %ERRORLEVEL% EQU 0 (
    echo ============================================
    echo    BUILD SUCCESSFUL!
    echo ============================================
    echo.
    echo Your IPA is ready. Download it from:
    echo https://expo.dev/accounts/(your-account)/projects/x-client/builds
    echo.
    echo To sideload with AltStore:
    echo 1. Download AltStore from altstore.io
    echo 2. Install on your iPhone
    echo 3. Tap + and select the IPA
    echo.
) else (
    echo.
    echo [ERROR] Build failed. Check the error above.
    echo Common fixes:
    echo - Make sure you accepted Apple Developer agreement (Apple Developer app on iPhone)
    echo - Make sure you're logged in to Expo: eas login
    echo - When asked about paid account, select "No" (free works)
)

pause
