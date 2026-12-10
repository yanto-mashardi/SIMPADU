#!/usr/bin/env bash
set -euo pipefail
cd /opt/simpadu
test "$(git branch --show-current)" = main
test -z "$(git status --porcelain)"
git fetch origin main
old=$(git rev-parse HEAD)
new=$(git rev-parse origin/main)
git merge-base --is-ancestor "$old" "$new"
# Test candidate in an isolated worktree before stopping production.
tmp=$(mktemp -d)
trap 'git worktree remove --force "$tmp" 2>/dev/null || true; rmdir "$tmp" 2>/dev/null || true' EXIT
git worktree add --detach "$tmp" "$new"
(cd "$tmp"; env -u SIMPADU_ENV -u SIMPADU_AUTH -u SIMPADU_DATA -u SIMPADU_ADMIN_PASSWORD npm test)
systemctl stop simpadu
backup=$(bash deploy/backup.sh) || { systemctl start simpadu; exit 1; }
echo "$old $backup" > /var/backups/simpadu/last-release
git merge --ff-only "$new"
systemctl start simpadu
for i in $(seq 1 20); do
 if curl --fail --silent http://127.0.0.1:3100/healthz | grep -q '"auth":true'; then echo "Updated $new; backup $backup"; exit 0; fi
 sleep 1
done
echo "Health check failed; service stopped. Restore via deploy/rollback.sh after review." >&2
systemctl stop simpadu
exit 1
