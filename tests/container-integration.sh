#!/usr/bin/env bash
set -euo pipefail

image="${1:?Usage: container-integration.sh IMAGE}"
container_name="borderless-integration-${GITHUB_RUN_ID:-local}"
base_url="http://127.0.0.1:8080"

cleanup() {
  if docker container inspect "$container_name" >/dev/null 2>&1; then
    docker rm --force "$container_name" >/dev/null
  fi
}
trap cleanup EXIT

docker run --detach --name "$container_name" --publish 8080:8080 "$image"

ready=false
for attempt in {1..20}; do
  if curl --fail --silent "$base_url/" --output /tmp/borderless-index.html; then
    ready=true
    break
  fi
  sleep 2
done

if [[ "$ready" != true ]]; then
  docker logs "$container_name"
  echo "Container did not serve the app within 40 seconds." >&2
  exit 1
fi

grep --quiet '<title>Borderless' /tmp/borderless-index.html
grep --quiet 'quotes.js' /tmp/borderless-index.html
curl --fail --silent "$base_url/quotes.js" | grep --quiet 'Psalm 23:1'
curl --fail --silent "$base_url/styles.css" | grep --quiet 'verse-card'

status="$(curl --silent --output /dev/null --write-out '%{http_code}' "$base_url/missing-resource")"
if [[ "$status" != 404 ]]; then
  echo "Expected a missing resource to return HTTP 404, got $status." >&2
  exit 1
fi

echo "Container HTTP integration checks passed."
