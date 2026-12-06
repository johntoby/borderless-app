#!/usr/bin/env bash
set -euo pipefail

image="${1:?Usage: container-integration.sh IMAGE}"
container_name="borderless-integration-${GITHUB_RUN_ID:-local}"
base_url="http://127.0.0.1:8080"
test_dir="$(mktemp -d)"

cleanup() {
  if docker container inspect "$container_name" >/dev/null 2>&1; then
    docker rm --force "$container_name" >/dev/null
  fi
  rm -f "$test_dir/index.html" "$test_dir/quotes.js" "$test_dir/styles.css"
  rmdir "$test_dir"
}
trap cleanup EXIT

docker run --detach --name "$container_name" --publish 8080:8080 "$image"

ready=false
for attempt in {1..20}; do
  if curl --fail --silent "$base_url/" --output "$test_dir/index.html"; then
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

grep --quiet '<title>Borderless' "$test_dir/index.html"
grep --quiet 'quotes.js' "$test_dir/index.html"
curl --fail --silent "$base_url/quotes.js" --output "$test_dir/quotes.js"
grep --quiet 'Psalm 23:1' "$test_dir/quotes.js"
curl --fail --silent "$base_url/styles.css" --output "$test_dir/styles.css"
grep --quiet 'verse-card' "$test_dir/styles.css"

status="$(curl --silent --output /dev/null --write-out '%{http_code}' "$base_url/missing-resource")"
if [[ "$status" != 404 ]]; then
  echo "Expected a missing resource to return HTTP 404, got $status." >&2
  exit 1
fi

echo "Container HTTP integration checks passed."
