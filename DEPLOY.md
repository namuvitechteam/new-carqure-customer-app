# Deploying CarQure to a Hostinger VPS running HestiaCP

The site builds to plain static files (Vite SPA) — no Node needed on the server.
Everything you upload lives in `carqure-site.zip` (built from `npm run build`,
contents of `dist/`: `index.html`, `assets/`, `.htaccess`).

## 1. Create the site in HestiaCP

1. Log in to Hestia (`https://YOUR_VPS_IP:8083`).
2. **Web → Add Web Domain** → enter your domain (e.g. `carqure-preview.yourdomain.com`).
3. Point the domain's DNS A record at the VPS IP (at your registrar or Hestia's DNS if you use it).
4. After it's created, edit the domain and enable **SSL Support** + **Let's Encrypt** (needs DNS to resolve first).

## 2. Upload the build

Option A — Hestia File Manager:
1. **Files** (or the domain's folder icon) → navigate to
   `/home/<hestia-user>/web/<domain>/public_html/`.
2. Delete the default `index.html` placeholder.
3. Upload `carqure-site.zip` and extract it there. Confirm `index.html`, `assets/`, and `.htaccess` sit directly inside `public_html`.

Option B — scp from your machine:
```
scp carqure-site.zip <ssh-user>@<vps-ip>:/tmp/
ssh <ssh-user>@<vps-ip>
sudo unzip -o /tmp/carqure-site.zip -d /home/<hestia-user>/web/<domain>/public_html/
sudo chown -R <hestia-user>:<hestia-user> /home/<hestia-user>/web/<domain>/public_html/
```

## 3. Make SPA routes work (deep links like /services)

This depends on which web stack your Hestia install uses (check **Server Settings → Web Server**):

**If it's `nginx + apache2` (Hestia's classic default):** nothing to do — the
bundled `.htaccess` already rewrites unknown paths to `index.html`.

**If it's nginx-only (`php-fpm` templates):** Apache never runs, so `.htaccess`
is ignored. Create an SPA nginx template once (as root over SSH):

```
cd /usr/local/hestia/data/templates/web/nginx/php-fpm
cp default.tpl spa.tpl
cp default.stpl spa.stpl
# in BOTH spa.tpl and spa.stpl, inside the `location / {` block, change:
#     try_files $uri $uri/ =404;        (or similar)
# to:
#     try_files $uri $uri/ /index.html;
```

Then in Hestia: **Edit domain → Advanced Options → Web Template (nginx) → `spa`** and save.

## 4. Verify

- Open `https://<domain>/` — home page loads.
- Open `https://<domain>/services` **directly in a new tab** — must load the services page, not a 404. If it 404s, step 3 isn't applied yet.
- Check a service deep link: `https://<domain>/services/car_ac_service`.

## Notes for the handoff to the backend team (Namuvi)

- All API calls go through one file: `src/api/client.ts`. It currently runs on
  mocks (`USE_MOCK = true`). To wire the real backend: set `USE_MOCK = false`
  and provide `VITE_NAMUVI_BASE_URL` in a `.env` file at build time, then rebuild.
- Endpoints the client expects: `GET /services`, `GET /faq`, `POST /bookings`
  (payload: `{ name, phone, carBrand, vehicleNumber?, service? }`).
- They must add CORS allow-origins for the deployed domain (and `http://localhost:5173` for dev).
- Rebuild + redeploy = `npm run build`, re-zip `dist/`, re-upload.
