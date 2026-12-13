#!/usr/bin/env bash
# One-time: stores deployment secrets in GitHub (encrypted). Contains no secret values itself.
# Usage: PEM=/path/key.pem DOCKERHUB_TOKEN=... deploy/set-secrets.sh
set -euo pipefail
REPO=${REPO:-Chinmaya1999/uuo}
PEM=${PEM:?set PEM=/path/to/key.pem}
gh secret set SSH_PRIVATE_KEY -R "$REPO" < "$PEM"
gh secret set SSH_HOST -R "$REPO" --body "${SSH_HOST:-43.205.228.121}"
gh secret set SSH_USER -R "$REPO" --body "${SSH_USER:-ec2-user}"
[ -z "${DOCKERHUB_TOKEN:-}" ] || {
  gh secret set DOCKERHUB_USERNAME -R "$REPO" --body "${DOCKERHUB_USERNAME:-awsmallick1999}"
  gh secret set DOCKERHUB_TOKEN -R "$REPO" --body "$DOCKERHUB_TOKEN"
}
gh variable set SITE_URL -R "$REPO" --body "${SITE_URL:-https://uuoinnovation.com}"
gh secret list -R "$REPO"
