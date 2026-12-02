# Deployment & handover

Everything needed to run, deploy and hand this site over.

## Where everything lives

| Piece | Service | Owner | Notes |
| --- | --- | --- | --- |
| Domain `gepinnovation.co.uk` | GoDaddy | Client | Also holds Microsoft 365 mail records — **never edit those** |
| DNS | GoDaddy | Client | External DNS; only two records point at the site |
| Source code | GitHub `majidhazeriuk-stack/GEP-Web` | Client | Mirror of the developer repo, pushed automatically |
| Build source | GitHub `KelvinBenny/Gepinnovation` | Developer | Private; the developer's working copy |
| Hosting | GoDaddy cPanel (the `.com` hosting plan) | Client | Built files uploaded to `public_html` |
| HTTPS | cPanel AutoSSL | — | Auto-issued and auto-renewed |
| Email | Microsoft 365 | Client | Independent of this site |

`git push` publishes to **both** GitHub repos (the `origin` remote has two push URLs).

## How a change goes live

```mermaid
flowchart LR
    A[pnpm build] --> B[dist/]
    B --> C[upload to cPanel<br/>public_html]
    C --> D[gepinnovation.co.uk]
```

1. `pnpm build` (Node 22, pnpm 10.18.0)
2. Copy the **contents of `dist/`** plus `deploy/apache/.htaccess` into the
   document root of the site.
3. The `.htaccess` supplies the SPA fallback and long-lived caching.

Nothing is compiled on the server — Apache serves the files exactly as built.

## Local development

```bash
pnpm install
pnpm dev        # http://localhost:5173
pnpm check      # TypeScript
pnpm build      # dist/
```

A dependency-free preview of the built site: `pnpm build && python3 serve_local.py 8000`.

## DNS at GoDaddy

Only these records point at the web host:

| Type | Name | Value |
| --- | --- | --- |
| `A` | `@` | the hosting IP shown in cPanel (e.g. `132.148.102.70`, same as `.com`) |
| `CNAME` | `www` | `gepinnovation.co.uk` |

Everything else must stay as it is, in particular:

| Record | Purpose |
| --- | --- |
| `MX` → `gepinnovation-co-uk.mail.protection.outlook.com` | Microsoft 365 mail |
| `TXT` → `v=spf1 include:secureserver.net -all` | SPF |
| `TXT` → `NETORGFT19542149.onmicrosoft.com` | M365 domain verification |
| `TXT _dmarc` | DMARC policy |
| `CNAME autodiscover` → `autodiscover.outlook.com` | Outlook setup |
| `CNAME`/`A` for `email`, `sip`, `lyncdiscover`, `msoid` | Teams / M365 services |

Changing any of those breaks the client's company email.

**Rollback:** point `A @` back at `75.2.60.5` and `CNAME www` at
`gepinnovation.netlify.app`. Mail records are never touched, so email is
unaffected throughout.

## Handover to the client

Nothing to transfer: the domain, DNS and hosting are already in the client's
GoDaddy account. What he needs is access for the developer and a short
walkthrough of the upload step.

1. **GoDaddy → Account Settings → Delegate Access** — invite the developer's
   email with Domains + Hosting access. Avoid sharing the account password.
2. Repositories: `GEP-Web` is his; the developer repo stays private.
3. Document the deploy loop: `pnpm build` → cPanel File Manager → upload the zip
   → extract into `public_html`.

## Costs

| Item | Cost |
| --- | --- |
| Hosting | Already paid by the client (shared with the `.com` site) |
| HTTPS certificate | Free (cPanel AutoSSL) |
| Domain + Microsoft 365 | Paid by the client |

No hosting badge, no per-seat fee and no additional accounts.

## Troubleshooting

| Symptom | Cause / fix |
| --- | --- |
| Deep links 404 | `.htaccess` missing from the document root, or `AllowOverride` disabled |
| Files land in the wrong place | Upload into the **document root of `.co.uk`**, not a subfolder of the `.com` WordPress site |
| `500 Internal Server Error` after upload | `.htaccess` syntax error or `mod_rewrite` unavailable — delete the file to restore |
| No padlock on `.co.uk` | cPanel → **SSL/TLS Status → Run AutoSSL** once the domain is added |
| Old version still showing | Browser cache — hashed bundles change every build, so hard-refresh |
| Site feels slow / no CDN | Expected on shared hosting; move to Cloudflare or GitHub Pages if it matters |

## Retired hosts

- **Cloudflare Workers** (`gepinnovation.kelvinbenny14.workers.dev`) — `wrangler.jsonc`
  removed in `ee70d00`. Delete the Worker in the Cloudflare dashboard.
- **Netlify** (`gepinnovation.netlify.app`) — dropped for the free-tier badge and
  paid collaborator seats. `netlify.toml` is removed with the cutover commit.
