#!/usr/bin/env bash
set -euo pipefail
cd /opt/simpadu
read -r sha backup < /var/backups/simpadu/last-release
test -f "$backup"
test "$(sqlite3 "$backup" 'PRAGMA integrity_check;')" = ok
echo "Rollback restores database to $backup. Changes since backup will be lost."
read -r -p 'Type ROLLBACK to confirm: ' confirm
test "$confirm" = ROLLBACK
systemctl stop simpadu
bash deploy/backup.sh
git reset --hard "$sha"
rm -f /var/lib/simpadu/simpadu.sqlite-wal /var/lib/simpadu/simpadu.sqlite-shm
install -o simpadu -g simpadu -m 0600 "$backup" /var/lib/simpadu/simpadu.sqlite
systemctl start simpadu
