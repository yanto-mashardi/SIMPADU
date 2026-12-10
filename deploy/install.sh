#!/usr/bin/env bash
set -euo pipefail
test "$(id -u)" = 0
cd /opt/simpadu
test "$(git branch --show-current)" = main
test "$(node -p 'Number(process.versions.node.split(".")[0])')" -ge 24
command -v sqlite3 >/dev/null
id simpadu >/dev/null 2>&1 || useradd --system --home-dir /var/lib/simpadu --shell /usr/sbin/nologin simpadu
install -d -o simpadu -g simpadu -m 0700 /var/lib/simpadu
install -d -m 0700 /etc/simpadu /var/backups/simpadu
if [ ! -f /etc/simpadu/production.env ]; then install -m 0600 deploy/production.env.example /etc/simpadu/production.env; fi
install -m 0644 deploy/simpadu.service /etc/systemd/system/simpadu.service
systemctl daemon-reload
echo 'Configure /etc/simpadu/production.env, then systemctl enable --now simpadu'
