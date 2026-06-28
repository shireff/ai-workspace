#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKUP_ROOT="${SCRIPT_DIR}/backup"
STAMP="$(date +%Y%m%d_%H%M%S)"
KIRO="${HOME}/.kiro/steering"
AGENTS="${HOME}/.agents/brain"

echo ""
echo "==============================="
echo " AI Workspace Backup"
echo "==============================="
echo ""

if [ -d "${KIRO}" ]; then
  KIRO_DEST="${BACKUP_ROOT}/kiro-${STAMP}"
  mkdir -p "${KIRO_DEST}"
  cp -r "${KIRO}/." "${KIRO_DEST}/"
  echo "  Kiro  : ${KIRO_DEST}"
else
  echo "  [skip] Kiro steering not found at ${KIRO}"
fi

if [ -d "${AGENTS}" ]; then
  AGENTS_DEST="${BACKUP_ROOT}/agents-${STAMP}"
  mkdir -p "${AGENTS_DEST}"
  cp -r "${AGENTS}/." "${AGENTS_DEST}/"
  echo "  Agents: ${AGENTS_DEST}"
else
  echo "  [skip] Antigravity brain not found at ${AGENTS}"
fi

echo ""
echo "Backup complete."
echo ""
