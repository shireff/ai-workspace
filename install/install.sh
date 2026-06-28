#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
LOG_DIR="${SCRIPT_DIR}/logs"
LOG_FILE="${LOG_DIR}/install-$(date +%Y%m%d_%H%M%S).log"

mkdir -p "${LOG_DIR}"

FOUND_KIRO=false
FOUND_AG=false

[ -d "${HOME}/.kiro" ]   && FOUND_KIRO=true
[ -d "${HOME}/.agents" ] && FOUND_AG=true

echo "" | tee -a "${LOG_FILE}"
echo "===============================" | tee -a "${LOG_FILE}"
echo " AI Workspace - Smart Installer" | tee -a "${LOG_FILE}"
echo "===============================" | tee -a "${LOG_FILE}"
echo "" | tee -a "${LOG_FILE}"

$FOUND_KIRO && echo "[FOUND] Kiro        at ${HOME}/.kiro" | tee -a "${LOG_FILE}"
$FOUND_AG   && echo "[FOUND] Antigravity at ${HOME}/.agents" | tee -a "${LOG_FILE}"
$FOUND_KIRO || echo "[NOT FOUND] Kiro (${HOME}/.kiro)" | tee -a "${LOG_FILE}"
$FOUND_AG   || echo "[NOT FOUND] Antigravity (${HOME}/.agents)" | tee -a "${LOG_FILE}"

echo "" | tee -a "${LOG_FILE}"
echo "Running backup..." | tee -a "${LOG_FILE}"
bash "${SCRIPT_DIR}/backup.sh" >> "${LOG_FILE}" 2>&1
echo "Backup done." | tee -a "${LOG_FILE}"
echo "" | tee -a "${LOG_FILE}"

if $FOUND_KIRO; then
  echo "Installing to Kiro..." | tee -a "${LOG_FILE}"
  bash "${SCRIPT_DIR}/install-kiro.sh" >> "${LOG_FILE}" 2>&1
  echo "  Done." | tee -a "${LOG_FILE}"
fi

if $FOUND_AG; then
  echo "Installing to Antigravity..." | tee -a "${LOG_FILE}"
  bash "${SCRIPT_DIR}/install-antigravity.sh" >> "${LOG_FILE}" 2>&1
  echo "  Done." | tee -a "${LOG_FILE}"
fi

if ! $FOUND_KIRO && ! $FOUND_AG; then
  echo "No targets found. Nothing installed." | tee -a "${LOG_FILE}"
  echo "Run install-kiro.sh or install-antigravity.sh manually." | tee -a "${LOG_FILE}"
fi

echo "" | tee -a "${LOG_FILE}"
echo "===============================" | tee -a "${LOG_FILE}"
echo " Install Complete" | tee -a "${LOG_FILE}"
echo " Log: ${LOG_FILE}" | tee -a "${LOG_FILE}"
echo "===============================" | tee -a "${LOG_FILE}"
echo "" | tee -a "${LOG_FILE}"
