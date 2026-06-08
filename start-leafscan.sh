#!/usr/bin/env bash
set -euo pipefail

# Load NVM and environment variables (essential for GUI launchers)
export NVM_DIR="$HOME/.nvm"
if [ -s "$NVM_DIR/nvm.sh" ]; then
  set +eu
  source "$NVM_DIR/nvm.sh"
  set -eu
fi

# Ensure correct Node and npm PATH is visible to the script
export PATH="$HOME/.local/bin:$HOME/.nvm/versions/node/v24.15.0/bin:/usr/local/bin:/usr/bin:/bin:$PATH"


PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKEND_DIR="$PROJECT_DIR/backend"
FRONTEND_DIR="$PROJECT_DIR/leaf-scan-ai-frontend"

BACKEND_PORT="${BACKEND_PORT:-5000}"
FRONTEND_PORT="${FRONTEND_PORT:-3000}"
BACKEND_ENV="$BACKEND_DIR/.env"
FRONTEND_ENV="$FRONTEND_DIR/.env.local"

SETUP_ONLY=0
if [ "${1:-}" = "--setup-only" ]; then
  SETUP_ONLY=1
fi

ensure_backend_env() {
  if [ -f "$BACKEND_ENV" ]; then
    return
  fi

  {
    echo "PORT=$BACKEND_PORT"
    echo "NODE_ENV=development"
    echo "MONGODB_URI=mongodb://127.0.0.1:27017/leafscan_ai"
    echo "MONGODB_DB_NAME=leafscan_ai"
    echo "ALLOWED_ORIGIN=http://localhost:$FRONTEND_PORT,http://127.0.0.1:$FRONTEND_PORT"
    echo "UPLOAD_DIR=uploads"
    echo "MAX_IMAGE_SIZE_MB=5"
    echo "MAX_DOCUMENT_SIZE_MB=25"
  } > "$BACKEND_ENV"
}

ensure_frontend_env() {
  if [ -f "$FRONTEND_ENV" ]; then
    return
  fi

  echo "NEXT_PUBLIC_API_BASE_URL=http://localhost:$BACKEND_PORT/api/v1" > "$FRONTEND_ENV"
}

install_backend_deps() {
  if [ -d "$BACKEND_DIR/node_modules" ]; then
    return
  fi

  echo "Installing backend dependencies..."
  cd "$BACKEND_DIR"
  npm install
}

install_frontend_deps() {
  if [ -d "$FRONTEND_DIR/node_modules" ]; then
    return
  fi

  echo "Installing frontend dependencies..."
  cd "$FRONTEND_DIR"
  if command -v pnpm >/dev/null 2>&1; then
    pnpm install
  else
    npm install --no-package-lock --prefer-offline --no-audit --no-fund
  fi
}

prepare_database() {
  cd "$BACKEND_DIR"
  npm run db:setup
  npm run db:seed
}

cleanup() {
  if [ -n "${BACKEND_PID:-}" ]; then
    kill "$BACKEND_PID" 2>/dev/null || true
  fi
  if [ -n "${FRONTEND_PID:-}" ]; then
    kill "$FRONTEND_PID" 2>/dev/null || true
  fi
}

ensure_backend_env
ensure_frontend_env
install_backend_deps
install_frontend_deps
prepare_database

if [ "$SETUP_ONLY" -eq 1 ]; then
  echo "LeafScan AI setup is ready."
  exit 0
fi

trap cleanup INT TERM EXIT

echo "Starting LeafScan AI..."
echo "Backend:  http://localhost:$BACKEND_PORT/api/v1/health"
echo "Frontend: http://localhost:$FRONTEND_PORT"

cd "$BACKEND_DIR"
PORT="$BACKEND_PORT" npm run dev &
BACKEND_PID=$!

cd "$FRONTEND_DIR"
npm run dev -- -H 127.0.0.1 -p "$FRONTEND_PORT" &
FRONTEND_PID=$!

sleep 5
if command -v xdg-open >/dev/null 2>&1; then
  xdg-open "http://localhost:$FRONTEND_PORT" >/dev/null 2>&1 || true
fi

wait "$BACKEND_PID" "$FRONTEND_PID"
