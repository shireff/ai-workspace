#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"

echo ""
echo "==============================="
echo " AI Workspace - Update"
echo "==============================="
echo ""

if git -C "${ROOT}" rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "Pulling latest from remote..."
  if ! git -C "${ROOT}" pull; then
    echo ""
    echo "[error] Git pull failed. Check your connection or resolve conflicts."
    echo "Aborting update."
    exit 1
  fi
  echo ""
  echo "Pull successful."
  echo ""
else
  echo "[warning] Not a git repository. Skipping pull."
  echo "Running sync with local files."
  echo ""
fi

bash "${SCRIPT_DIR}/sync.sh"

echo ""
echo "Update complete."
echo ""
