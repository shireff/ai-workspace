@echo off
title AI Workspace - Update

set ROOT=%~dp0..

echo.
echo ===============================
echo  AI Workspace - Update
echo ===============================
echo.

rem ── Pull latest from remote ───────────────────────────────────────────
echo Checking for updates...
git -C "%ROOT%" status --porcelain > nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo [warning] Not a git repository or git not available.
    echo Skipping pull. Running sync with local files.
    echo.
    goto sync
)

git -C "%ROOT%" pull
if %ERRORLEVEL% neq 0 (
    echo.
    echo [error] Git pull failed. Check your connection or resolve conflicts.
    echo Aborting update.
    pause
    exit /b 1
)

echo.
echo Pull successful.
echo.

:sync
call "%~dp0sync.bat"

echo.
echo Update complete.
echo.

pause
