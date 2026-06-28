@echo off
title AI Workspace - Sync

echo.
echo ===============================
echo  AI Workspace Sync
echo ===============================
echo.

call "%~dp0install-kiro.bat"
call "%~dp0install-antigravity.bat"

echo.
echo =========================
echo  Everything Synced
echo =========================
echo.

pause
