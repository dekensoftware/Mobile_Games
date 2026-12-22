#!/bin/bash
# Makes the games server start by itself every time the Pi boots.
# Run it once, from the Pi:   sudo bash <this folder>/setup.sh
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
# Run the server as the account that owns this folder, so it can read the game files
USER_NAME="$(stat -c %U "$DIR")"
if [ "$USER_NAME" = "root" ] || [ -z "$USER_NAME" ]; then USER_NAME="${SUDO_USER:-root}"; fi
echo "The games server will run as: $USER_NAME"
cat > /etc/systemd/system/games.service <<UNIT
[Unit]
Description=Games server (TV table for the family games)
After=network-online.target
Wants=network-online.target
RequiresMountsFor=$DIR

[Service]
User=$USER_NAME
WorkingDirectory=$DIR
ExecStart=/usr/bin/python3 $DIR/server.py
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
UNIT
systemctl daemon-reload
systemctl enable games
systemctl restart games
sleep 2
systemctl --no-pager --lines=0 status games | head -3
IP=$(hostname -I | awk '{print $1}')
echo
echo "Games server is running and will start on every boot."
echo "  Phones: http://$IP:8090"
echo "  TV:     http://$IP:8090/tv"
