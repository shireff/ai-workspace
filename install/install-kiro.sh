#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
KIRO="${HOME}/.kiro"

echo ""
echo "==============================="
echo " Installing AI Workspace to Kiro"
echo "==============================="
echo ""

mkdir -p "${KIRO}/steering"

echo "Copying Brain..."
cp -r "${ROOT}/brain/." "${KIRO}/steering/"

echo ""
echo "Installation Finished."
echo "  Source : ${ROOT}/brain"
echo "  Target : ${KIRO}/steering"
echo ""
