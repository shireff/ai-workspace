@echo off
title AI Workspace - Backup

set KIRO=%USERPROFILE%\.kiro\steering
set AGENTS=%USERPROFILE%\.agents\brain
set BACKUP_ROOT=%~dp0backup

for /f "tokens=1-3 delims=/ " %%a in ("%date%") do set TODAY=%%c%%b%%a
set STAMP=%TODAY%_%time:~0,2%%time:~3,2%%time:~6,2%
set STAMP=%STAMP: =0%

echo.
echo ===============================
echo  AI Workspace - Backup
echo ===============================
echo.

if exist "%KIRO%" (
    set KIRO_DEST=%BACKUP_ROOT%\kiro-%STAMP%
    echo Backing up Kiro steering...
    mkdir "%KIRO_DEST%"
    xcopy "%KIRO%" "%KIRO_DEST%" /E /Y /I /Q
    echo   Saved to: %KIRO_DEST%
) else (
    echo   [skip] Kiro steering not found at %KIRO%
)

echo.

if exist "%AGENTS%" (
    set AGENTS_DEST=%BACKUP_ROOT%\agents-%STAMP%
    echo Backing up Antigravity brain...
    mkdir "%AGENTS_DEST%"
    xcopy "%AGENTS%" "%AGENTS_DEST%" /E /Y /I /Q
    echo   Saved to: %AGENTS_DEST%
) else (
    echo   [skip] Antigravity brain not found at %AGENTS%
)

echo.
echo Backup complete.
echo.
