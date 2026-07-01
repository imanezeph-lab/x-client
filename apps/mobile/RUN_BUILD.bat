@echo off
title X Client - IPA Build
cd /d "%~dp0"
echo ============================================
echo    Building your IPA...
echo    You'll be asked for your Apple ID.
echo    A free Apple ID works for sideloading!
echo ============================================
echo.

npx eas build --platform ios --profile sideload --clear-cache

echo.
echo Done! Press any key to exit.
pause >nul
