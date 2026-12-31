# Deploying litaim.com (GitHub Pages + Squarespace DNS)

## Repository
- **Repo URL:** `https://github.com/StayyLit/litaim.com`
- **Target Domain:** `litaim.com` (and `www.litaim.com`)

## 1. Upload Files to GitHub
1. Push or upload this directory to the root of `https://github.com/StayyLit/litaim.com` on the `main` branch:
   - `index.html`
   - `privacy.html`
   - `terms.html`
   - `app-ads.txt`
   - `DEPLOY.md`
   - `css/styles.css`
   - `js/projects.js`
   - `js/app.js`
2. Open **Settings → Pages** in GitHub:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
   - Click **Save**.
3. Under **Custom domain**, enter `litaim.com` and click **Save** (this creates a `CNAME` file in the repo root).
4. Once DNS propagates, enable **Enforce HTTPS**.

## 2. Configure Squarespace DNS
Open **Squarespace → Domains → litaim.com → DNS → DNS Settings**.

**Do NOT delete or overwrite existing `MX` or `TXT` records** (required for `stayylit@litaim.com` email routing/verification).

Add the following **4 `A` records** for the apex host (`@`):

| Type | Host | Data / Value |
| :--- | :--- | :--- |
| `A` | `@` | `185.199.108.153` |
| `A` | `@` | `185.199.109.153` |
| `A` | `@` | `185.199.110.153` |
| `A` | `@` | `185.199.111.153` |

Add the following **`CNAME` record** for `www`:

| Type | Host | Data / Value |
| :--- | :--- | :--- |
| `CNAME` | `www` | `stayylit.github.io` |

Remove any conflicting default parking `A` or `CNAME` records for `@` or `www` **only**. Keep all `MX` and `TXT` records intact.

## 3. Verify Live Endpoints
After DNS propagation (typically 15 minutes to 24 hours):
- `https://litaim.com/`
- `https://litaim.com/privacy.html`
- `https://litaim.com/terms.html`
- `https://litaim.com/app-ads.txt`

## 4. Adding Future Builds
Append a new object to `window.LITAIM_PROJECTS` in `js/projects.js`. `js/app.js` renders it into the **More Builds** grid automatically.
