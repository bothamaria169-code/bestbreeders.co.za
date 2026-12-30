# Run Best Breeders on your own server

This works the same way as homeandhousefurnitures.co.za and can share its server. The site runs in Docker, visitors reach it through a Cloudflare Tunnel, no ports are opened, and other websites on the server are not touched. The server checks GitHub every two minutes. If a new version fails, the old one keeps running.

## 1. Install

Log in to the server as root and run:

```bash
curl -fsSL https://raw.githubusercontent.com/bothamaria169-code/bestbreeders.co.za/main/deploy/setup.sh | bash
```

It asks you to choose an admin password. If the furniture shop runs on the same server, it uses that shop's Cloudflare tunnel, and offers its email settings. Settings are stored only on the server, in `/opt/bestbreeders/.env`. Run the same command again to change one.

## 2. Connect the domain

1. Add `bestbreeders.co.za` to the same Cloudflare account as the furniture shop. Then, at the company where you registered the domain, change the nameservers to the two Cloudflare gives you.
2. In Cloudflare, open **Zero Trust > Networks > Tunnels** and open the furniture shop's tunnel.
3. Add a public hostname: `bestbreeders.co.za`, service type **HTTP**, URL **bestbreeders:3000**. Repeat for `www`. If Cloudflare says a DNS record already exists, delete the old record for that name first.

If the furniture shop is not on this server, create a new tunnel of type **Cloudflared** instead, and give its token to the install command.

## 3. Open for business

Sign in at `https://bestbreeders.co.za/admin/`. Add your details, puppies and products, then open **Go live and backup** and press **Update public site**. Until you do, visitors see the sample site and Google is told not to list it.

## Useful commands

See whether it is running:

```bash
docker ps --filter name=bestbreeders
```

See the last updates:

```bash
journalctl -u bestbreeders-deploy -n 50 --no-pager
```

Copy all records and photos into one file (a daily copy of the records is also kept for 30 days in the same place):

```bash
docker run --rm -v bestbreeders_data:/data:ro -v /root:/out alpine tar czf /out/bestbreeders-backup.tar.gz -C /data .
```

Stop automatic updates:

```bash
systemctl disable --now bestbreeders-deploy.timer
```
