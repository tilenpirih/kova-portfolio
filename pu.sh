#!/usr/bin/env bash
set -euo pipefail

IMAGE=registry.ventic.tv/personal/tilen/kova
NAMESPACE=personal-tilen
DEPLOYMENT=kova

cd "$(dirname "$0")"

TAG=$(git rev-parse --short HEAD)
if ! git diff --quiet HEAD; then
  TAG="$TAG-dirty"
  echo "warning: uncommitted changes, tagging as $TAG"
fi

echo "==> build $IMAGE:$TAG"
docker build -t "$IMAGE:$TAG" -t "$IMAGE:latest" .

echo "==> push"
docker push "$IMAGE:$TAG"
docker push "$IMAGE:latest"

echo "==> apply manifests"
kubectl apply -f kubernetes/

# The deployment tracks :latest, so a restart is what pulls the new image.
echo "==> roll out"
kubectl rollout restart "deploy/$DEPLOYMENT" -n "$NAMESPACE"
kubectl rollout status "deploy/$DEPLOYMENT" -n "$NAMESPACE" --timeout=2m

kubectl get pods -n "$NAMESPACE" -l "app=$DEPLOYMENT" \
  -o jsonpath='{range .items[*]}{.metadata.name}{"  "}{.status.containerStatuses[0].imageID}{"\n"}{end}'
