# Deploy on the server (greenhr.in → 98.95.104.83)

Ubuntu, Node 24, PM2, nginx. App folder: `/home/ubuntu/greenhr`, PM2 name `greenhr`, port **3005**
(3000–3004 and 5000–5004 are used by other projects on this server; don't touch their nginx files).

## Update to the latest code

```bash
cd /home/ubuntu/greenhr
git pull origin main
npm ci
npm run build
pm2 restart greenhr
```

`NEXT_PUBLIC_*` values are baked in at build time, so after changing them in `.env.local` run `npm run build` again, then restart.

## .env.local on the server

```bash
nano /home/ubuntu/greenhr/.env.local
```

See `.env.example` for every key. After filling the DB values:

```bash
npm run db:check   # connection, tables, permissions
npm run db:setup   # creates the leads, trials and short link tables if missing (needs CREATE TABLE once)
npm run db:check
pm2 restart greenhr --update-env
```

If SQL Server is on another machine, its firewall must allow 98.95.104.83 on port 1433.

If the website login (`greenhr_web`) cannot create tables, run `sql/003_create_short_links.sql` once in SSMS as the DB owner, then give the website login its rights:

```sql
GRANT SELECT, INSERT, UPDATE ON dbo.greenhr_web_links TO greenhr_web;
GRANT SELECT, INSERT ON dbo.greenhr_web_link_clicks TO greenhr_web;
```

`npm run db:check` must show ✔ for both short link tables before the Short links tab works.

## nginx: /etc/nginx/sites-available/greenhr.in

HTTP/2, one canonical host (greenhr.in → www.greenhr.in), and the real visitor IP for rate limits.

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name greenhr.in www.greenhr.in;
    return 301 https://www.greenhr.in$request_uri;
}

server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name greenhr.in;
    ssl_certificate /etc/letsencrypt/live/greenhr.in/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/greenhr.in/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;
    return 301 https://www.greenhr.in$request_uri;
}

server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name www.greenhr.in;
    ssl_certificate /etc/letsencrypt/live/greenhr.in/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/greenhr.in/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;

    add_header Strict-Transport-Security "max-age=31536000" always;
    client_max_body_size 1m;

    location / {
        proxy_pass http://127.0.0.1:3005;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        # Overwrite (not append), so visitors can't fake their IP to dodge the form rate limits.
        proxy_set_header X-Forwarded-For $remote_addr;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-Host $host;
    }
}
```

```bash
sudo cp /etc/nginx/sites-available/greenhr.in ~/greenhr.in.nginx.bak   # backup first
sudo nano /etc/nginx/sites-available/greenhr.in                         # replace with the block above
sudo nginx -t && sudo systemctl reload nginx                            # only reloads if the test passes
```

If `nginx -t` fails: `sudo cp ~/greenhr.in.nginx.bak /etc/nginx/sites-available/greenhr.in && sudo nginx -t`.

## Speed for Indian visitors

The server is in the US (about 300 ms per round trip from India). Putting the domain behind Cloudflare (free plan, proxied DNS, SSL mode "Full (strict)") serves pages from Indian edge locations and cuts first-load time a lot.
