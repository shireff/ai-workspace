#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
LOG_DIR="${SCRIPT_DIR}/logs"
LOG_FILE="${LOG_DIR}/setup-$(date +%Y%m%d_%H%M%S).log"
mkdir -p "${LOG_DIR}"

log() { echo "$1" | tee -a "${LOG_FILE}"; }

log "========================================"
log "  AI Workspace - Full Setup"
log "  $(date)"
log "========================================"
log ""

# ── Check Node.js ─────────────────────────────────────────────────────────────
log "Checking Node.js..."
if ! command -v node >/dev/null 2>&1; then
    log "[ERROR] Node.js not found."
    echo ""
    echo " Node.js is required. Download from: https://nodejs.org"
    echo ""
    exit 1
fi
NODE_VER="$(node --version)"
log "  Node.js ${NODE_VER} found."

# ── Run build ─────────────────────────────────────────────────────────────────
log ""
log "Building packages..."
cd "${ROOT}"
if ! npm run all >> "${LOG_FILE}" 2>&1; then
    log "[ERROR] Build failed. Check log: ${LOG_FILE}"
    exit 1
fi
log "  Build complete."

# ── Detect targets ────────────────────────────────────────────────────────────
log ""
log "Detecting installed AI tools..."

FOUND_KIRO=false
FOUND_AG=false
FOUND_VSCODE=false
FOUND_CURSOR=false
FOUND_WINDSURF=false

[ -d "${HOME}/.kiro" ]                                    && FOUND_KIRO=true
[ -d "${HOME}/.agents" ]                                  && FOUND_AG=true

# VS Code
[ -d "${HOME}/.config/Code/User" ]                        && FOUND_VSCODE=true       # Linux
[ -d "${HOME}/Library/Application Support/Code/User" ]    && FOUND_VSCODE=true       # macOS

# Cursor
[ -d "${HOME}/.config/Cursor/User" ]                      && FOUND_CURSOR=true
[ -d "${HOME}/Library/Application Support/Cursor/User" ]  && FOUND_CURSOR=true

# WindSurf
[ -d "${HOME}/.config/WindSurf/User" ]                    && FOUND_WINDSURF=true
[ -d "${HOME}/Library/Application Support/WindSurf/User" ] && FOUND_WINDSURF=true

$FOUND_KIRO     && log "  [FOUND] Kiro"
$FOUND_AG       && log "  [FOUND] Antigravity"
$FOUND_VSCODE   && log "  [FOUND] VS Code"
$FOUND_CURSOR   && log "  [FOUND] Cursor"
$FOUND_WINDSURF && log "  [FOUND] WindSurf"

# ── Backup ────────────────────────────────────────────────────────────────────
log ""
log "Creating backup..."
bash "${SCRIPT_DIR}/backup.sh" >> "${LOG_FILE}" 2>&1
log "  Backup done."

# ── Install Kiro ──────────────────────────────────────────────────────────────
if $FOUND_KIRO; then
    log ""
    log "Installing to Kiro..."
    mkdir -p "${HOME}/.kiro/steering"
    cp -r "${ROOT}/brain/." "${HOME}/.kiro/steering/"
    log "  Kiro -> ${HOME}/.kiro/steering"
fi

# ── Install Antigravity ───────────────────────────────────────────────────────
if $FOUND_AG; then
    log ""
    log "Installing to Antigravity..."
    mkdir -p "${HOME}/.agents/brain"
    cp -r "${ROOT}/brain/." "${HOME}/.agents/brain/"
    log "  Antigravity -> ${HOME}/.agents/brain"
fi

# ── Copy copilot-instructions.md to .github/ ──────────────────────────────────
# VS Code, Cursor, and WindSurf all read .github/copilot-instructions.md
# from the open workspace root automatically.
log ""
log "Writing copilot-instructions.md to .github/..."
mkdir -p "${ROOT}/.github"
cp "${ROOT}/dist/copilot/.github/copilot-instructions.md" \
   "${ROOT}/.github/copilot-instructions.md"
log "  Done -> ${ROOT}/.github/copilot-instructions.md"

# ── Inject global VS Code settings ───────────────────────────────────────────
log ""
log "Injecting Copilot instructions into VS Code global settings..."
if node "${SCRIPT_DIR}/inject-vscode-settings.js" >> "${LOG_FILE}" 2>&1; then
  log "  VS Code global settings updated."
else
  log "  [skip] Could not update VS Code settings."
fi

# ── Summary ───────────────────────────────────────────────────────────────────
log ""
log "========================================"
log "  Setup Complete!"
log "  Log: ${LOG_FILE}"
log "========================================"

echo ""
echo " ========================================"
echo "   AI Workspace - Setup Complete!"
echo " ========================================"
echo ""
$FOUND_KIRO     && echo "  [OK] Kiro"
$FOUND_AG       && echo "  [OK] Antigravity"
$FOUND_VSCODE   && echo "  [OK] VS Code (Copilot)"
$FOUND_CURSOR   && echo "  [OK] Cursor"
$FOUND_WINDSURF && echo "  [OK] WindSurf"
echo ""
echo "  Log saved to: ${LOG_FILE}"
echo ""
echo "  Next step for VS Code / Cursor / WindSurf:"
echo "  Press Ctrl+Shift+P and choose 'Reload Window'"
echo ""
