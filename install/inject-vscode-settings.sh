#!/usr/bin/env bash
# Injects Copilot global instructions into VS Code User settings.
# Safe: adds keys only if not already present. Never overwrites existing content.
set -euo pipefail

BRAIN_PATH="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)/.github/copilot-instructions.md"

# Resolve VS Code settings path per OS
if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "cygwin" || "$OSTYPE" == "win32" ]]; then
  SETTINGS="$APPDATA/Code/User/settings.json"
elif [[ "$OSTYPE" == "darwin"* ]]; then
  SETTINGS="$HOME/Library/Application Support/Code/User/settings.json"
else
  SETTINGS="$HOME/.config/Code/User/settings.json"
fi

if [[ ! -f "$SETTINGS" ]]; then
  echo "[skip] VS Code settings not found at: $SETTINGS"
  exit 0
fi

echo "VS Code settings: $SETTINGS"
echo "Brain path: $BRAIN_PATH"

# Check if already injected
if grep -q "copilot-instructions.md" "$SETTINGS" 2>/dev/null; then
  echo "[skip] Copilot instructions already present in VS Code settings."
  exit 0
fi

# The injection block to add (before the closing brace)
INJECTION="  \"github.copilot.chat.codeGeneration.instructions\": [{\"file\": \"${BRAIN_PATH}\"}],
  \"github.copilot.chat.reviewSelection.instructions\": [{\"file\": \"${BRAIN_PATH}\"}],
  \"github.copilot.chat.testGeneration.instructions\": [{\"file\": \"${BRAIN_PATH}\"}],"

# Insert before the last closing brace
# Works for JSONC files (with comments and trailing commas)
sed -i "s|^}$|${INJECTION}\n}|" "$SETTINGS"

echo "Done — Copilot instructions injected into VS Code global settings."
echo "Reload VS Code (Ctrl+Shift+P → Reload Window) to apply."
