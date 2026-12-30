#!/usr/bin/env bash
# One-time setup for an Ubuntu or Debian server. Safe to run again to change a setting.
# It installs Docker if missing, saves your settings on this server only, and starts
# the site. It does not touch the firewall, web server or other sites.
set -euo pipefail

APP=/opt/bestbreeders
SHOP=/opt/homeandhouse
URL=https://github.com/bothamaria169-code/bestbreeders.co.za.git

main() {
  [ "$(id -u)" = 0 ] || { echo "Run this as root (sudo)."; exit 1; }
  command -v apt-get > /dev/null || { echo "This script supports Ubuntu and Debian."; exit 1; }
  if ! command -v git > /dev/null || ! command -v curl > /dev/null; then
    apt-get update -q && apt-get install -yq git curl ca-certificates
  fi
  if ! command -v docker > /dev/null; then curl -fsSL https://get.docker.com | sh; fi
  docker compose version > /dev/null || { echo "Docker is installed without 'docker compose'. Install the docker-compose-plugin package, then run this again."; exit 1; }

  mkdir -p "$APP"
  [ -d "$APP/repo/.git" ] || git clone -q --branch main "$URL" "$APP/repo"
  touch "$APP/.env"; chmod 600 "$APP/.env"

  echo; echo "Press Enter to keep the current value, or to skip one you don't have yet. Passwords and keys stay hidden as you type."
  ask SITE_URL "Website address" "https://bestbreeders.co.za"
  while :; do
    ask ADMIN_PASSWORD "Choose an admin password, 10 characters or more" "" hidden
    [ "$(saved "$APP" ADMIN_PASSWORD | wc -m)" -ge 11 ] && break
    echo "That is too short. You need it to sign in at /admin."; put ADMIN_PASSWORD ""
  done

  # Reuse the furniture shop's tunnel when it is running on this server.
  if [ -z "$(saved "$APP" CLOUDFLARE_TUNNEL_TOKEN)" ] && docker network inspect homeandhouse_default > /dev/null 2>&1 \
     && [ -n "$(docker ps -q --filter label=com.docker.compose.project=homeandhouse --filter label=com.docker.compose.service=cloudflared)" ]; then
    put SHARED_TUNNEL yes
    echo "Using the furniture shop's Cloudflare tunnel, so no new token is needed."
  else
    put SHARED_TUNNEL ""
    ask CLOUDFLARE_TUNNEL_TOKEN "Cloudflare tunnel token" "" hidden
  fi

  if [ -n "$(saved "$SHOP" SMTP2GO_API_KEY)" ] && [ -z "$(saved "$APP" SMTP2GO_API_KEY)" ]; then echo "The furniture shop's SMTP2GO key is on this server. Press Enter to use it here too."; fi
  ask SMTP2GO_API_KEY "SMTP2GO API key, for emails to you about new requests" "$(saved "$SHOP" SMTP2GO_API_KEY)" hidden
  ask EMAIL_FROM "Send those emails from (a sender verified in SMTP2GO)" "$(saved "$SHOP" EMAIL_FROM)"
  ask NOTIFY_EMAIL "Send those emails to" "$(saved "$SHOP" SUPPORT_EMAIL)"

  # The timer runs a copy outside the repo, so an update can't change it mid-run.
  cat > /etc/systemd/system/bestbreeders-deploy.service <<'UNIT'
[Unit]
Description=Update bestbreeders.co.za
After=network-online.target docker.service
Wants=network-online.target
[Service]
Type=oneshot
ExecStart=/opt/bestbreeders/deploy.sh
UNIT
  cat > /etc/systemd/system/bestbreeders-deploy.timer <<'UNIT'
[Unit]
Description=Check for site updates every two minutes
[Timer]
OnBootSec=1min
OnUnitInactiveSec=2min
[Install]
WantedBy=timers.target
UNIT
  git -C "$APP/repo" fetch -q origin main
  git -C "$APP/repo" show origin/main:deploy/deploy.sh > "$APP/deploy.sh.new"
  chmod 755 "$APP/deploy.sh.new"; mv "$APP/deploy.sh.new" "$APP/deploy.sh"

  echo; echo "Starting the site."
  "$APP/deploy.sh" --force
  systemctl daemon-reload
  systemctl enable -q --now bestbreeders-deploy.timer
  echo; echo "Done. The site is running and updates itself from GitHub."
  if [ -n "$(saved "$APP" SHARED_TUNNEL)" ] || [ -n "$(saved "$APP" CLOUDFLARE_TUNNEL_TOKEN)" ]; then
    echo "Last step, in the Cloudflare tunnel: add the public hostname bestbreeders.co.za, type HTTP, URL bestbreeders:3000"
  else
    echo "It is not public yet: run this again with your Cloudflare tunnel token."
  fi
}

# saved DIR NAME: a value stored earlier
saved() { [ -r "$1/.env" ] || return 0; sed -n "s/^$2='\(.*\)'\$/\1/p" "$1/.env"; }

# put NAME VALUE: store it, or remove it when empty
put() {
  local tmp; tmp=$(mktemp "$APP/.env.XXXXXX")
  { grep -v "^$1=" "$APP/.env" || true; [ -z "$2" ] || printf "%s='%s'\n" "$1" "$2"; } > "$tmp"
  mv "$tmp" "$APP/.env"
}

# ask NAME "Question" "default" [hidden]
ask() {
  local name=$1 question=$2 default=$3 hide=${4:-} current value=""
  current=$(saved "$APP" "$name")
  local shown=${current:-$default}
  if [ -n "$hide" ]; then
    if [ -n "$shown" ]; then shown="saved"; else shown="none"; fi
    read -rsp "$question [$shown]: " value < /dev/tty; echo
  else
    read -rp "$question [${shown:-none}]: " value < /dev/tty
  fi
  value=${value:-${current:-$default}}
  value=$(printf '%s' "$value" | tr -d "\r\n'" | sed 's/^[[:space:]]*//; s/[[:space:]]*$//')
  put "$name" "$value"
}

main
