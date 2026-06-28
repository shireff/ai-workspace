@echo off
title AI Workspace - Install Antigravity

set ROOT=%~dp0..
set AG=%USERPROFILE%\.agents

echo.
echo ===============================
echo Installing AI Workspace
echo ===============================
echo.

if not exist "%AG%" (
    mkdir "%AG%"
)

if not exist "%AG%\brain" (
    mkdir "%AG%\brain"
)

echo Copying Brain...

xcopy "%ROOT%\brain" "%AG%\brain" /E /Y /I

echo.
echo Installation Finished.
echo.

pause