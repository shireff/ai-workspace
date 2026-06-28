#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
AGENTS="${HOME}/.agents"

echo ""
echo "==============================="
echo " Installing AI Workspace to Antigravity"
echo "==============================="
echo ""

mkdir -p "${AGENTS}/brain"

echo "Copying Brain..."
cp -r "${ROOT}/brain/." "${AGENTS}/brain/"

echo ""
echo "Installation Finished."
echo "  Source : ${ROOT}/brain"
echo "  Target : ${AGENTS}/brain"
echo ""
