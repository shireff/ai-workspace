@echo off
setlocal enabledelayedexpansion
title AI Workspace - Full Setup

set ROOT=%~dp0..
set LOG_DIR=%~dp0logs
set LOG_FILE=%LOG_DIR%\setup-%date:/=-%_%time::=-.%.log
set LOG_FILE=%LOG_FILE: =0%

if not exist "%LOG_DIR%" mkdir "%LOG_DIR%"

call :log "========================================"
call :log "  AI Workspace - Full Setup"
call :log "  %date% %time%"
call :log "========================================"
call :log ""

rem ── Check Node.js ────────────────────────────────────────────────────────────
call :log "Checking Node.js..."
node --version >nul 2>&1
if %ERRORLEVEL% neq 0 (
    call :log "[ERROR] Node.js not found."
    echo.
    echo  Node.js is required. Download from: https://nodejs.org
    echo.
    pause
    exit /b 1
)
for /f "tokens=*" %%v in ('node --version') do set NODE_VER=%%v
call :log "  Node.js %NODE_VER% found."

rem ── Run build ────────────────────────────────────────────────────────────────
call :log ""
call :log "Building packages..."
cd /d "%ROOT%"
call npm run all >> "%LOG_FILE%" 2>&1
if %ERRORLEVEL% neq 0 (
    call :log "[ERROR] Build failed. Check log: %LOG_FILE%"
    echo.
    echo  Build failed. See: %LOG_FILE%
    echo.
    pause
    exit /b 1
)
call :log "  Build complete."

rem ── Detect targets ───────────────────────────────────────────────────────────
call :log ""
call :log "Detecting installed AI tools..."

set FOUND_KIRO=0
set FOUND_AG=0
set FOUND_VSCODE=0
set FOUND_CURSOR=0
set FOUND_WINDSURF=0

if exist "%USERPROFILE%\.kiro"                           set FOUND_KIRO=1
if exist "%USERPROFILE%\.agents"                         set FOUND_AG=1
if exist "%APPDATA%\Code\User"                           set FOUND_VSCODE=1
if exist "%APPDATA%\Cursor\User"                         set FOUND_CURSOR=1
if exist "%APPDATA%\WindSurf\User"                       set FOUND_WINDSURF=1

if %FOUND_KIRO%==1      call :log "  [FOUND] Kiro"
if %FOUND_AG%==1        call :log "  [FOUND] Antigravity"
if %FOUND_VSCODE%==1    call :log "  [FOUND] VS Code"
if %FOUND_CURSOR%==1    call :log "  [FOUND] Cursor"
if %FOUND_WINDSURF%==1  call :log "  [FOUND] WindSurf"

rem ── Backup ───────────────────────────────────────────────────────────────────
call :log ""
call :log "Creating backup..."
call "%~dp0backup.bat" >> "%LOG_FILE%" 2>&1
call :log "  Backup done."

rem ── Install Kiro ─────────────────────────────────────────────────────────────
if %FOUND_KIRO%==1 (
    call :log ""
    call :log "Installing to Kiro..."
    if not exist "%USERPROFILE%\.kiro\steering" mkdir "%USERPROFILE%\.kiro\steering"
    xcopy "%ROOT%\brain" "%USERPROFILE%\.kiro\steering" /E /Y /I /Q >> "%LOG_FILE%" 2>&1
    call :log "  Kiro -> %USERPROFILE%\.kiro\steering"
)

rem ── Install Antigravity ───────────────────────────────────────────────────────
if %FOUND_AG%==1 (
    call :log ""
    call :log "Installing to Antigravity..."
    if not exist "%USERPROFILE%\.agents\brain" mkdir "%USERPROFILE%\.agents\brain"
    xcopy "%ROOT%\brain" "%USERPROFILE%\.agents\brain" /E /Y /I /Q >> "%LOG_FILE%" 2>&1
    call :log "  Antigravity -> %USERPROFILE%\.agents\brain"
)

rem ── Install VS Code Copilot ───────────────────────────────────────────────────
if %FOUND_VSCODE%==1 (
    call :log ""
    call :log "Installing to VS Code (GitHub Copilot)..."
    call :copilot_install "%APPDATA%\Code\User" "VS Code"
)

rem ── Install Cursor ────────────────────────────────────────────────────────────
if %FOUND_CURSOR%==1 (
    call :log ""
    call :log "Installing to Cursor..."
    call :copilot_install "%APPDATA%\Cursor\User" "Cursor"
)

rem ── Install WindSurf ─────────────────────────────────────────────────────────
if %FOUND_WINDSURF%==1 (
    call :log ""
    call :log "Installing to WindSurf..."
    call :copilot_install "%APPDATA%\WindSurf\User" "WindSurf"
)

rem ── Copy .github to project folder ──────────────────────────────────────────
call :log ""
call :log "Writing copilot-instructions.md to project .github/..."
if not exist "%ROOT%\.github" mkdir "%ROOT%\.github"
copy /Y "%ROOT%\dist\copilot\.github\copilot-instructions.md" "%ROOT%\.github\copilot-instructions.md" >nul
call :log "  Done -> %ROOT%\.github\copilot-instructions.md"

rem ── Inject global VS Code settings ──────────────────────────────────────────
call :log ""
call :log "Injecting Copilot instructions into VS Code global settings..."
node "%ROOT%\install\inject-vscode-settings.js" >> "%LOG_FILE%" 2>&1
if %ERRORLEVEL% equ 0 (
    call :log "  VS Code Copilot settings updated."
) else (
    call :log "  [skip] Could not update VS Code Copilot settings."
)

rem ── Inject Cody AI settings ───────────────────────────────────────────────
call :log ""
call :log "Injecting brain instructions into Cody AI settings..."
node "%ROOT%\install\inject-cody-settings.js" >> "%LOG_FILE%" 2>&1
if %ERRORLEVEL% equ 0 (
    call :log "  Cody AI settings updated."
) else (
    call :log "  [skip] Could not update Cody AI settings."
)

rem ── Summary ──────────────────────────────────────────────────────────────────
call :log ""
call :log "========================================"
call :log "  Setup Complete!"
call :log "  Log: %LOG_FILE%"
call :log "========================================"

echo.
echo  ========================================
echo   AI Workspace - Setup Complete!
echo  ========================================
echo.
if %FOUND_KIRO%==1      echo   [OK] Kiro
if %FOUND_AG%==1        echo   [OK] Antigravity
if %FOUND_VSCODE%==1    echo   [OK] VS Code (Copilot)
if %FOUND_CURSOR%==1    echo   [OK] Cursor
if %FOUND_WINDSURF%==1  echo   [OK] WindSurf
echo.
echo   Log saved to:
echo   %LOG_FILE%
echo.
echo   Next step for VS Code / Cursor:
echo   Press Ctrl+Shift+P and choose "Reload Window"
echo.
pause
exit /b 0

rem ── Subroutines ──────────────────────────────────────────────────────────────

:copilot_install
set IDE_USER_DIR=%~1
set IDE_NAME=%~2
rem Inject copilot instructions into global VS Code / Cursor settings
set SETTINGS_FILE=%IDE_USER_DIR%\settings.json

rem Add .github/copilot-instructions.md to the workspace .github folder.
rem The per-workspace .github/copilot-instructions.md is auto-read by Copilot.
rem We write to the package folder — already handled by build-copilot.cjs.
call :log "  %IDE_NAME% settings at: %SETTINGS_FILE%"

rem Verify settings.json exists so we do not break an existing install
if not exist "%SETTINGS_FILE%" (
    call :log "  [skip] %IDE_NAME% settings.json not found."
    exit /b 0
)
call :log "  %IDE_NAME% -> copilot-instructions.md already written to .github/"
exit /b 0

:log
echo %~1
echo %~1 >> "%LOG_FILE%"
exit /b 0
