# Deployment & DNS runbook

**Status: not deployed.** This document describes how to publish the site when that is explicitly
approved. Nothing here has been applied to the live domain, DNS zone or GitHub repository settings.

## Target

| Item              | Value                                      |
| ----------------- | ------------------------------------------ |
| Live URL          | `https://portfolio.silasnet.win`           |
| GitHub repository | `https://github.com/silasnetwin/portfolio` |
| GitHub account    | `silasnetwin`                              |
| Hosting           | GitHub Pages (Actions build)               |
| DNS provider      | Cloudflare (`silasnet.win` zone)           |
| Output            | Static `dist/` from `npm run build`        |

The repository already exists. At the time of writing it contains only a README and `CNAME`; the
site itself has not been pushed or published.

## 1. One-time GitHub Pages setup

1. Open **GitHub → `silasnetwin/portfolio` → Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**. Do not choose “Deploy from a
   branch”; the workflow supplies the artifact.
3. Confirm the custom domain field shows `portfolio.silasnet.win` (it comes from `public/CNAME`).
   If asked to verify, add the TXT record GitHub shows and click **Verify**.
4. Leave **Enforce HTTPS** off until the certificate has been issued. Enable it afterwards.

## 2. Deploy

The workflow runs on pushes to `main` and can also be triggered manually via `workflow_dispatch`.
It lints, type-checks, builds and deploys `dist/`.

1. Push to `main`.
2. Watch **Actions → Deploy to GitHub Pages**.
3. The `build` job checks the project; the `deploy` job publishes the artifact.
4. Open the environment URL shown on the deploy job.

The first deployment can take a few minutes while GitHub provisions the Pages site and certificate.

## 3. Cloudflare DNS

The zone `silasnet.win` is on Cloudflare (`brian.ns.cloudflare.com`, `violet.ns.cloudflare.com`).
Add or edit this record:

| Type  | Name        | Target                  | TTL  | Proxy status                        |
| ----- | ----------- | ----------------------- | ---- | ----------------------------------- |
| CNAME | `portfolio` | `silasnetwin.github.io` | Auto | **DNS only** (grey cloud) initially |

Rules:

- Use a **CNAME**, not an A record, because this is a subdomain and GitHub’s documented target for
  a project Pages site is `<user>.github.io`.
- Keep the record **DNS only** while GitHub issues the certificate. A proxied record can prevent
  HTTP-01 validation and leave the site on GitHub’s “certificate not yet issued” state.
- Do not point the apex `silasnet.win` at this project.
- Remove any conflicting `portfolio` A/AAAA/CNAME records first.

After GitHub shows **Certificate issued** and `https://portfolio.silasnet.win` loads over HTTPS:

1. Set Cloudflare **SSL/TLS → Overview** to **Full (strict)**.
2. Optionally switch the `portfolio` record to **Proxied** (orange cloud).
3. Purge the Cloudflare cache and confirm HTTPS still works.

If the site is proxied before the certificate exists, temporarily set the record back to DNS only,
wait for issuance, then re-enable the proxy.

## 4. Verify

From a terminal:

```bash
# DNS should resolve to GitHub (when DNS only) or Cloudflare (when proxied)
nslookup portfolio.silasnet.win

# Headers and status
curl -I https://portfolio.silasnet.win

# The HTML should contain the portfolio title
curl -s https://portfolio.silasnet.win | Select-String "Silas"
```

Checks:

- `200 OK` on `/` over HTTPS.
- Valid certificate for `portfolio.silasnet.win`.
- A missing path such as `/does-not-exist` renders `public/404.html`.
- `/og.png` returns a 1200×630 PNG.
- `/CNAME` is not exposed as a broken page (GitHub consumes it; it is not served as content).
- No mixed-content or console errors.
- `robots.txt` and `sitemap.xml` use the custom domain.

## 5. Rollback

- **Redeploy an older build:** Actions → Deploy to GitHub Pages → open the last known-good run →
  **Re-run jobs**.
- **Revert a bad change:** revert the commit on `main` and run the workflow again.
- **DNS rollback:** restore the previous `portfolio` record in Cloudflare. Keep a note of the old
  value before editing.
- **Disable the site:** Settings → Pages → unpublish, or remove the custom domain. This is
  destructive and should only be done on request.

## 6. Subpath fallback

If the custom domain is removed and the site is served from `https://silasnetwin.github.io/portfolio/`:

1. Build with `VITE_BASE_PATH=/portfolio/ npm run build`.
2. Remove `public/CNAME` (or GitHub will keep redirecting to the custom domain).
3. Update canonical, Open Graph, JSON-LD, `robots.txt` and `sitemap.xml` URLs to the subpath.
4. Update the workflow to pass `VITE_BASE_PATH` if the fallback becomes permanent.

This is a fallback, not the intended production setup.

## 7. Troubleshooting

| Symptom                                    | Likely cause                                             | Fix                                                 |
| ------------------------------------------ | -------------------------------------------------------- | --------------------------------------------------- |
| GitHub Pages 404                           | Pages source not set to Actions, or no successful deploy | Check Settings → Pages and the workflow run         |
| Cloudflare 404 with GitHub content missing | Record points to the wrong target or a stale A record    | CNAME `portfolio → silasnetwin.github.io`, DNS only |
| “Certificate not yet issued”               | Proxied record, wrong DNS target, or DNS not propagated  | Grey-cloud the record and wait                      |
| Redirect loop                              | Cloudflare SSL mode set to Flexible                      | Set SSL/TLS to Full (strict)                        |
| Blank page / assets 404                    | Built for a subpath or wrong base                        | Rebuild with the correct `VITE_BASE_PATH`           |
| Old page after deploy                      | Cloudflare/browser cache                                 | Purge Cloudflare cache, hard reload                 |
| Custom domain resets to old value          | `public/CNAME` changed or removed                        | Restore `portfolio.silasnet.win`, rebuild, redeploy |
