#!/usr/bin/env bash
set -e

export PATH="$HOME/.nvm/versions/node/v20.20.2/bin:$PATH"

if ! command -v node >/dev/null 2>&1; then
  echo "Node não encontrado em ~/.nvm/versions/node/v20.20.2/bin"
  echo "Instale o nvm em https://github.com/nvm-sh/nvm e rode: nvm install 20"
  exit 1
fi

npm run build