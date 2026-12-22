#!/usr/bin/env bash
# Runs on the server. Usage: APP_PORT=3201 deploy.sh <image:tag>
# Zero-downtime-ish: health-checks a candidate container first, then swaps; rolls back on failure.
# Touches only containers named "uuo*".
set -Eeuo pipefail
IMAGE=${1:?usage: deploy.sh image:tag}
APP=uuo
DIR="$HOME/uuo"
ENV_FILE="$DIR/app.env"
PORT=${APP_PORT:-3201}
CAND_PORT=${CANDIDATE_PORT:-18201}

log() { printf '[deploy] %s\n' "$*"; }
exists() { docker container inspect "$1" >/dev/null 2>&1; }
exec 9>"$DIR/deploy.lock"; flock -n 9 || { log "another deployment is running"; exit 1; }
touch "$ENV_FILE"

if ! exists "$APP" && ss -ltnH "sport = :$PORT" | grep -q .; then log "port $PORT in use by another service"; exit 1; fi

run() { # name, publish spec
  docker run -d --name "$1" -p "$2" --env-file "$ENV_FILE" --init -v uuo-data:/data \
    --memory 300m --memory-swap 600m -e NODE_OPTIONS=--max-old-space-size=200 \
    --cap-drop ALL --security-opt no-new-privileges --read-only --tmpfs /tmp --tmpfs /app/.next/cache:mode=1777,size=64m \
    --log-opt max-size=10m --log-opt max-file=3 "$IMAGE" >/dev/null
}
healthy() {
  for _ in $(seq 1 30); do
    [ "$(docker inspect -f '{{.State.Running}}' "$1")" = true ] || return 1
    docker exec "$1" node -e "fetch('http://127.0.0.1:3000/',{signal:AbortSignal.timeout(4000)}).then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))" 2>/dev/null && return 0
    sleep 2
  done; return 1
}
restore() {
  trap - ERR INT TERM
  docker rm -f "$APP-candidate" >/dev/null 2>&1 || true
  if exists "$APP-previous"; then
    log "restoring previous release"
    docker rm -f "$APP" >/dev/null 2>&1 || true
    docker rename "$APP-previous" "$APP"; docker start "$APP" >/dev/null
  fi
}
trap 'restore; exit 1' ERR INT TERM

log "pulling $IMAGE"; docker pull -q "$IMAGE"
docker rm -f "$APP-candidate" >/dev/null 2>&1 || true
run "$APP-candidate" "127.0.0.1:$CAND_PORT:3000"
if ! healthy "$APP-candidate"; then
  docker logs --tail 40 "$APP-candidate" || true
  docker rm -f "$APP-candidate" >/dev/null
  log "candidate failed health check; running release unchanged"; exit 1
fi
docker rm -f "$APP-candidate" >/dev/null

log "switching"
if exists "$APP"; then
  docker rm -f "$APP-previous" >/dev/null 2>&1 || true
  docker stop -t 15 "$APP" >/dev/null; docker rename "$APP" "$APP-previous"
fi
run "$APP" "127.0.0.1:$PORT:3000"
docker update --restart unless-stopped "$APP" >/dev/null
if ! healthy "$APP"; then
  docker logs --tail 40 "$APP" || true
  exists "$APP-previous" || docker rm -f "$APP" >/dev/null
  restore; exit 1
fi
trap - ERR INT TERM
docker rm -f "$APP-previous" >/dev/null 2>&1 || true
REPO=${IMAGE%:*}
docker images "$REPO" --format '{{.Repository}}:{{.Tag}}' | grep -v ':latest$' | tail -n +4 | xargs -r docker rmi >/dev/null 2>&1 || true
log "live: $IMAGE on 127.0.0.1:$PORT"
