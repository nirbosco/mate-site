#!/usr/bin/env bash
# Mate installer for macOS.  Usage:  curl -fsSL https://mate.nirbosco.com/install.sh | bash
# Downloads Mate into ~/Documents/Mate and checks what you need. Installs nothing without telling you.
set -euo pipefail

URL="${MATE_URL:-https://mate.nirbosco.com/mate.zip}"
DEST="${MATE_DIR:-$HOME/Documents/Mate}"
ok()   { printf "  \033[32m✓\033[0m %s\n" "$1"; }
miss() { printf "  \033[33m•\033[0m %s\n" "$1"; }

echo ""
echo "Mate · מטה"
echo "────────────"

if [ "$(uname)" != "Darwin" ]; then
  echo "This installer is for macOS. On Windows/Linux, download $URL and unzip it."; exit 1
fi

echo "Checking what you have:"
NEED=0
if command -v claude >/dev/null 2>&1 || [ -d "/Applications/Claude.app" ]; then ok "Claude (app or Claude Code)"
else miss "Claude is missing. Download the app: https://claude.ai/download (a Pro or Max plan is required)"; NEED=1; fi

if python3 -c 'import sys; sys.exit(0 if sys.version_info >= (3,9) else 1)' >/dev/null 2>&1; then ok "Python 3"
else miss "Python 3 is missing. Run: xcode-select --install  (Apple's free developer tools)"; NEED=1; fi

if command -v node >/dev/null 2>&1; then ok "Node.js (optional, for design and building sites)"
else miss "Node.js (optional): needed only for design and building sites. https://nodejs.org"; fi

if command -v git >/dev/null 2>&1; then ok "git (optional)"
else miss "git (optional): installed together with xcode-select --install"; fi

echo ""
if [ -e "$DEST" ]; then
  echo "A Mate folder already exists at: $DEST"
  echo "To avoid overwriting your memory and projects, nothing was downloaded."
  echo "To install somewhere else: MATE_DIR=~/Documents/Mate2 bash install.sh"
  exit 0
fi

echo "Downloading Mate to: $DEST"
TMP="$(mktemp -d)"
curl -fsSL "$URL" -o "$TMP/mate.zip"
unzip -q "$TMP/mate.zip" -d "$TMP/x"
mkdir -p "$(dirname "$DEST")"
mv "$TMP/x/Mate" "$DEST"
rm -rf "$TMP"
ok "Mate is installed"

echo ""
echo "Getting started:"
echo "  1. Open the Claude app, go to the Code tab, and choose the folder: $DEST"
echo "     (or in the terminal: cd \"$DEST\" && claude)"
echo "  2. Type: תכיר אותי"
echo ""
[ "$NEED" = "1" ] && echo "Before you start, complete the items marked • above."
open "$DEST" 2>/dev/null || true
