#!/usr/bin/env bash

set -euo pipefail

# Build repo.zip at workspace root including everything except cards_and_transactions/node_modules
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
ZIP_PATH="$REPO_ROOT/repo.zip"

cd "$REPO_ROOT"
rm -f "$ZIP_PATH"

zip -r "$ZIP_PATH" . \
	-x 'cards_and_transactions/node_modules/*' \
	-x 'repo.zip'

echo "Created $ZIP_PATH"
