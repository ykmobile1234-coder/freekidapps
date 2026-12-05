# Launch Guide: Publishing `freekidapps.org` + App Subdomains

This guide walks through registering `freekidapps.org`, hosting the hub and separate app repos (like `kaboom`) for **$0/month**, and connecting subdomains like `kaboom.freekidapps.org`.

---

## Step 1: Register `freekidapps.org`

Register the domain at a transparent, low-cost registrar (roughly **\$10/year** for `.org`, with free WHOIS privacy):

- **Option A (Easiest all-in-one): Cloudflare Registrar** (`https://dash.cloudflare.com` → **Domain Registration → Register Domains**). Sells `.org` at wholesale cost with \$0 markup, and your DNS + Cloudflare Pages live in the same dashboard.
- **Option B: Porkbun or Namecheap**. If you buy there, point your nameservers to Cloudflare's free DNS plan (or manage DNS directly at your registrar).

> **Tip:** Verify `freekidapps.org` is available before purchasing; if taken, alternatives like `freekidsapps.org` or `freekidgames.org` follow the exact same steps below.

---

## Step 2: Host the Hub (`freekidapps.org`) for Free

You have two great **$0/month** hosting choices — both support automatic HTTPS and auto-deploy on every `git push` to `main`.

### Option A: Cloudflare Pages (Recommended — works with both public and private repos)

1. Go to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Select the repository **`ykmobile1234-coder/freekidapps`**.
3. Use these build settings:
   - **Framework preset:** None
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/` *(root)*
4. Click **Save and Deploy**.
5. Once deployed, open the project's **Custom domains** tab and add:
   - `freekidapps.org`
   - `www.freekidapps.org`
6. If your DNS is on Cloudflare, Cloudflare automatically creates the DNS records and SSL certificate. (Optional: add a Redirect Rule in Cloudflare to redirect `www.freekidapps.org/*` → `https://freekidapps.org/$1`.)

### Option B: GitHub Pages (Included workflow in `.github/workflows/deploy.yml`)

1. Open `https://github.com/ykmobile1234-coder/freekidapps/settings/pages`.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push any commit (or manually run the **Deploy FreeKidApps.org to GitHub Pages** workflow in the **Actions** tab).
4. At your DNS provider, add the following DNS records for the apex domain `freekidapps.org`:
   - **4 `A` records** for `@` pointing to GitHub Pages:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - **1 `CNAME` record** for `www` pointing to `ykmobile1234-coder.github.io`
5. Back in GitHub **Settings → Pages → Custom domain**, enter `freekidapps.org`, click **Save**, and enable **Enforce HTTPS**.

---

## Step 3: Connect Kaboom (`ykmobile1234-coder/task-dashboard`) to `kaboom.freekidapps.org`

Because each app uses its own subdomain (`kaboom.freekidapps.org`), your Vite app in `ykmobile1234-coder/task-dashboard` serves from root `/` with **no base-path changes needed**.

### If hosting `task-dashboard` on Cloudflare Pages (easiest):
1. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**, select **`ykmobile1234-coder/task-dashboard`**.
2. Use these build settings:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Click **Save and Deploy**.
4. Go to **Custom domains → Set up a custom domain** and enter **`kaboom.freekidapps.org`**.
5. Cloudflare automatically adds the `CNAME` record and issues HTTPS — live in ~1 minute!

### If hosting `task-dashboard` on GitHub Pages:
1. Enable GitHub Pages in **`ykmobile1234-coder/task-dashboard`** (**Settings → Pages → Source: GitHub Actions**).
2. At your DNS provider, add **one `CNAME` record**:
   - **Type:** `CNAME`
   - **Name:** `kaboom`
   - **Target:** `ykmobile1234-coder.github.io`
3. In **`task-dashboard`**'s **Settings → Pages → Custom domain**, enter `kaboom.freekidapps.org`, click **Save**, and enable **Enforce HTTPS**.

---

## Step 4: Publish Future Apps (`<newapp>.freekidapps.org`)

For every new kids app you build:
1. Repeat **Step 3** with its subdomain (e.g., `spelling.freekidapps.org`).
2. Add one entry to `apps.json` in this `freekidapps` repo + its cover image in `assets/`.
3. Push to `main` — the new app automatically appears on `freekidapps.org` with search and category filters enabled!
