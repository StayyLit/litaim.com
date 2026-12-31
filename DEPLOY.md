# Deploying litaim.com (Free Static Hosting)

Contact / Registrar Account: `stayylit@litaim.com`  
DNS Manager: **Squarespace Domains**

---

## Option A — GitHub Pages (Keeps DNS Inside Squarespace Domains)

1. Create a public GitHub repository (e.g., `litaim-site`).
2. Upload all files from this folder to the repository root (`index.html`, `privacy.html`, `terms.html`, `app-ads.txt`, `css/`, `js/`).
3. In GitHub: **Settings -> Pages -> Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: `main` / `/ (root)` -> **Save**.
4. Under **Custom domain**, enter `litaim.com` and click **Save** (Wait to enable **Enforce HTTPS** until DNS propagates).
5. In **Squarespace Domains -> DNS -> DNS Settings -> Custom Records**, remove conflicting default Squarespace parking records and add:

| Type | Host | Data / Points To |
| :--- | :--- | :--- |
| `A` | `@` | `185.199.108.153` |
| `A` | `@` | `185.199.109.153` |
| `A` | `@` | `185.199.110.153` |
| `A` | `@` | `185.199.111.153` |
| `AAAA` (optional IPv6) | `@` | `2606:50c0:8000::153` |
| `AAAA` (optional IPv6) | `@` | `2606:50c0:8001::153` |
| `AAAA` (optional IPv6) | `@` | `2606:50c0:8002::153` |
| `AAAA` (optional IPv6) | `@` | `2606:50c0:8003::153` |
| `CNAME` | `www` | `<YOUR_GITHUB_USERNAME>.github.io` |

6. Wait 15 minutes to 24 hours for DNS propagation, then check **Enforce HTTPS** in GitHub Pages settings.

---

## Option B — Cloudflare Pages (Recommended for Global CDN + Edge Rules)

1. Create a free Cloudflare account and go to **Workers & Pages -> Create -> Pages**.
2. Upload this folder directly (**Direct Upload**) or connect your GitHub repo (`litaim-site`). Leave build command blank and output directory as `/`.
3. Open your Pages project -> **Custom domains -> Set up a custom domain**:
   - **Apex domain (`litaim.com`):** Cloudflare requires pointing your domain's nameservers to Cloudflare's free DNS zone. In Cloudflare, add `litaim.com` on the Free plan, copy the two assigned Cloudflare nameservers, and paste them into **Squarespace Domains -> DNS -> Nameservers -> Use custom nameservers**. Cloudflare will automatically create the flattened `CNAME` records for `litaim.com` and `www.litaim.com`.
   - **Subdomain only (`www.litaim.com` while keeping Squarespace DNS):** Add `www.litaim.com` in Cloudflare Pages Custom domains **first** (skipping this causes a 522 error), then add this single record in Squarespace Domains:

| Type | Host | Data / Points To |
| :--- | :--- | :--- |
| `CNAME` | `www` | `<YOUR_PROJECT_NAME>.pages.dev` |

4. SSL/HTTPS certificates issue automatically once DNS validates.

---

## How to Add a New Clickable Project Button

Open `js/projects.js` and append one object inside `window.LITAIM_CONFIG.projects`:

```js
{
  id: "my-new-tool",
  section: "builds",          // "apps" for the Play Store card grid, "builds" for the button grid
  category: "Tools",          // Filter pill label ("Desktop", "Tools", "Docs", etc.)
  code: "04",                 // Short label shown on app cards
  name: "My New Tool",
  description: "Short one-line summary shown on the button.",
  status: "Live",
  statusType: "active",       // "active" (green) | "pending" (amber) | "planned" (blue)
  url: "https://example.com"  // Use "#" for unreleased placeholders
}
```

Save and push/re-upload. The site automatically generates the clickable button and filter category.

---

## Google Play Store & AdMob Checklist

- Privacy Policy URL for Play Console: `https://litaim.com/privacy.html`
- Terms URL (optional): `https://litaim.com/terms.html`
- Developer website for `app-ads.txt` crawling: `https://litaim.com`
- When enabling AdMob later, uncomment the `google.com, pub-...` line in `app-ads.txt` with your real publisher ID.
