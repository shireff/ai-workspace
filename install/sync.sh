#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo ""
echo "==============================="
echo " AI Workspace Sync"
echo "==============================="
echo ""

bash "${SCRIPT_DIR}/install-kiro.sh"
bash "${SCRIPT_DIR}/install-antigravity.sh"

echo ""
echo "========================="
echo " Everything Synced"
echo "========================="
echo ""
