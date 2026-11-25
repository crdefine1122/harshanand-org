#!/usr/bin/env bash
set -euo pipefail

APP_DIR="/opt/harshanand"
SERVICE_NAME="harshanand"
HEALTH_URL="http://127.0.0.1:3110/"
LOCK_FILE="/tmp/harshanand-deploy.lock"

BRANCH="main"
GIT_MODE="auto"
BUNDLE_PATH=""

while [[ $# -gt 0 ]]; do
  case "$1" in
    --skip-git)
      GIT_MODE="skip"
      shift
      ;;
    --pull)
      GIT_MODE="pull"
      shift
      ;;
    --bundle)
      if [[ $# -lt 2 ]]; then
        echo "ERROR: --bundle requires a file path" >&2
        exit 1
      fi
      GIT_MODE="bundle"
      BUNDLE_PATH="$2"
      shift 2
      ;;
    -h|--help)
      echo "Usage: $0 [branch] [--skip-git | --pull | --bundle <path>]"
      exit 0
      ;;
    *)
      BRANCH="$1"
      shift
      ;;
  esac
done

exec 200>"${LOCK_FILE}"
flock -x 200

export PATH="/usr/bin:/bin:/usr/local/bin"

echo "=========================================="
echo "Starting deployment for ${SERVICE_NAME} (branch: ${BRANCH})"
echo "Time: $(date -u)"
echo "Node: $(/usr/bin/node -v) | npm: $(/usr/bin/npm -v)"
echo "=========================================="

cd "${APP_DIR}"

if [[ "${GIT_MODE}" == "bundle" ]]; then
  echo "[1/4] Updating repository from bundle (${BUNDLE_PATH})..."
  git fetch "${BUNDLE_PATH}" "refs/heads/${BRANCH}:refs/remotes/origin/${BRANCH}"
  git checkout -B "${BRANCH}" "origin/${BRANCH}"
  git reset --hard "origin/${BRANCH}"
elif [[ "${GIT_MODE}" == "pull" ]]; then
  echo "[1/4] Pulling latest changes from origin/${BRANCH}..."
  GIT_TERMINAL_PROMPT=0 git fetch origin "${BRANCH}"
  git checkout "${BRANCH}"
  git reset --hard "origin/${BRANCH}"
elif [[ "${GIT_MODE}" == "auto" ]]; then
  echo "[1/4] Checking git remote..."
  if GIT_TERMINAL_PROMPT=0 git fetch origin "${BRANCH}" 2>/dev/null; then
    git checkout "${BRANCH}"
    git reset --hard "origin/${BRANCH}"
  else
    echo "    Skipping git fetch (no remote credentials configured); deploying current working tree at $(git rev-parse --short HEAD)."
  fi
else
  echo "[1/4] Skipping git update; deploying current working tree at $(git rev-parse --short HEAD)."
fi

echo "[2/4] Installing dependencies..."
env -u NODE_ENV -u ELECTRON_RUN_AS_NODE /usr/bin/npm ci --no-audit

echo "[3/4] Building Next.js production bundle..."
env -u NODE_ENV -u ELECTRON_RUN_AS_NODE /usr/bin/npm run build

echo "[4/4] Restarting ${SERVICE_NAME}.service..."
systemctl restart "${SERVICE_NAME}"

for i in $(seq 1 15); do
  if systemctl is-active --quiet "${SERVICE_NAME}" && curl -fs --max-time 3 "${HEALTH_URL}" >/dev/null; then
    echo "✓ ${SERVICE_NAME}.service is active and responding on ${HEALTH_URL}"
    echo "=========================================="
    echo "Deployment of ${BRANCH} ($(git rev-parse --short HEAD)) completed!"
    echo "=========================================="
    exit 0
  fi
  sleep 1
done

echo "ERROR: ${SERVICE_NAME}.service failed health check on ${HEALTH_URL}" >&2
systemctl status "${SERVICE_NAME}" --no-pager || true
exit 1
