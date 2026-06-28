@echo off
title AI Workspace - Smart Installer

set ROOT=%~dp0..
set KIRO=%USERPROFILE%\.kiro
set AGENTS=%USERPROFILE%\.agents
set LOG_DIR=%~dp0logs
set LOG_FILE=%LOG_DIR%\install-%date:/=-%.log

if not exist "%LOG_DIR%" mkdir "%LOG_DIR%"

echo. >> "%LOG_FILE%"
echo =============================== >> "%LOG_FILE%"
echo  Install started: %date% %time% >> "%LOG_FILE%"
echo =============================== >> "%LOG_FILE%"

echo.
echo ===============================
echo  AI Workspace - Smart Installer
echo ===============================
echo.

rem ── Detect available targets ──────────────────────────────────────────
set FOUND_KIRO=0
set FOUND_AG=0

if exist "%KIRO%"   set FOUND_KIRO=1
if exist "%AGENTS%" set FOUND_AG=1

if %FOUND_KIRO%==1   echo [FOUND] Kiro          at %KIRO%
if %FOUND_AG%==1     echo [FOUND] Antigravity   at %AGENTS%
if %FOUND_KIRO%==0   echo [NOT FOUND] Kiro      (%KIRO%)
if %FOUND_AG%==0     echo [NOT FOUND] Antigravity (%AGENTS%)

echo.

rem ── Backup existing data ─────────────────────────────────────────────
echo Running backup before install...
call "%~dp0backup.bat" >> "%LOG_FILE%" 2>&1
echo Backup done.
echo.

rem ── Install to detected targets ──────────────────────────────────────
if %FOUND_KIRO%==1 (
    echo Installing to Kiro...
    call "%~dp0install-kiro.bat" >> "%LOG_FILE%" 2>&1
    echo   Done.
)

if %FOUND_AG%==1 (
    echo Installing to Antigravity...
    call "%~dp0install-antigravity.bat" >> "%LOG_FILE%" 2>&1
    echo   Done.
)

if %FOUND_KIRO%==0 if %FOUND_AG%==0 (
    echo No targets found. Nothing installed.
    echo Run install-kiro.bat or install-antigravity.bat manually.
)

echo.
echo ===============================
echo  Install Complete
echo  Log: %LOG_FILE%
echo ===============================
echo.

pause
