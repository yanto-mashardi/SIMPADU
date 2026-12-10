#!/usr/bin/env bash
set -euo pipefail
umask 077
mkdir -p /var/backups/simpadu
stamp=$(date -u +%Y%m%dT%H%M%SZ)
dest="/var/backups/simpadu/$stamp.sqlite"
sqlite3 /var/lib/simpadu/simpadu.sqlite ".backup '$dest'"
test "$(sqlite3 "$dest" 'PRAGMA integrity_check;')" = ok
echo "$dest"
