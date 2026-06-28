@echo off
title AI Workspace - Install Kiro

set ROOT=%~dp0..
set KIRO=%USERPROFILE%\.kiro

echo.
echo ===============================
echo Installing AI Workspace to Kiro
echo ===============================
echo.

if not exist "%KIRO%" (
    mkdir "%KIRO%"
)

if not exist "%KIRO%\steering" (
    mkdir "%KIRO%\steering"
)

echo Copying Brain...

xcopy "%ROOT%\brain" "%KIRO%\steering" /E /Y /I

echo.
echo Installation Finished.
echo.

pause