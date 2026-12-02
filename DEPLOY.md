# Deployment & handover

Everything needed to run, deploy and hand this site over.

## Where everything lives

| Piece | Service | Owner | Notes |
| --- | --- | --- | --- |
| Domain registration | GoDaddy | Client | Renewal only; no DNS is served there any more |
| DNS | Cloudflare (`chin`/`chris.ns.cloudflare.com`) | Developer | Delegated from GoDaddy |
| Hosting | Cloudflare Workers, static assets (`gepinnovation`) | Developer | Free, no badge |
| HTTPS | Cloudflare (Let's Encrypt) | — | Auto-issued and auto-renewed |
| Source code | GitHub `majidhazeriuk-stack/GEP-Web` | Client | Mirrors the developer repo |
| Build source | GitHub `KelvinBenny/Gepinnovation` | Developer | Private |
| Email | Microsoft 365 | Client | Records live in Cloudflare DNS, untouched by deploys |

`git push` publishes to **both** GitHub repos (the `origin` remote has two push URLs).

## How a change goes live

```mermaid
flowchart LR
    A[pnpm build] --> B[dist/]
    B --> C[npx wrangler deploy]
    C --> D[Cloudflare edge]
    D --> E[gepinnovation.co.uk]
```

```bash
pnpm build
npx wrangler deploy      # uploads dist/ and attaches the custom domains
```

`wrangler.jsonc` describes the Worker:

| Setting | Value | Why |
| --- | --- | --- |
| `assets.directory` | `./dist` | the Vite build output |
| `assets.not_found_handling` | `single-page-application` | deep links resolve to `index.html` |
| `routes` | apex + `www`, `custom_domain: true` | Cloudflare creates the DNS records and certificates |

Do **not** add a `_redirects` file with `/* /index.html 200` — Workers rejects that as a loop (`code: 100324`).

## Local development

```bash
pnpm install
pnpm dev        # http://localhost:5173
pnpm check      # TypeScript
pnpm build      # dist/
python3 serve_local.py 8000   # preview the build with SPA fallback
```

## DNS in Cloudflare

Web records are managed by the Worker — do not hand-edit `A`/`CNAME` for the apex
or `www`; changing the `routes` entry and redeploying is the supported path.

Mail and Microsoft 365 records must stay **DNS only** (grey cloud). Proxying them
breaks the client's email:

| Record | Value | Purpose |
| --- | --- | --- |
| `MX` | `0 gepinnovation-co-uk.mail.protection.outlook.com` | mail delivery |
| `TXT @` | `v=spf1 include:secureserver.net -all` | SPF |
| `TXT @` | `NETORGFT19542149.onmicrosoft.com` | M365 domain verification |
| `TXT _dmarc` | `v=DMARC1; p=quarantine; adkim=r; aspf=r; rua=mailto:dmarc_rua@onsecureserver.net;` | DMARC |
| `CNAME autodiscover` | `autodiscover.outlook.com` | Outlook setup |
| `CNAME email` | `email.secureserver.net` | webmail |
| `CNAME sip` | `sipdir.online.lync.com` | Teams |
| `CNAME lyncdiscover` | `webdir.online.lync.com` | Teams |
| `CNAME msoid` | `clientconfig.microsoftonline-p.net` | M365 login |
| `SRV _sipfederationtls._tcp`, `SRV _sip._tls` | federation TLS | Teams federation |

DNSSEC is intentionally off at the registrar; enable it through Cloudflare later
if wanted.

## Rollback

| Failure | Rollback |
| --- | --- |
| Bad deploy | `npx wrangler rollback` (or redeploy a previous commit) |
| Domain should point elsewhere | In Cloudflare DNS, replace the Worker's `A` record with the old target |
| DNS should leave Cloudflare | At GoDaddy, set nameservers back to `ns49/ns50.domaincontrol.com` |

Mail records are never touched by deploys or rollbacks, so email is unaffected.

## Handover to the client

Everything is free-tier, and Cloudflare accounts allow **multiple members at no
cost** — unlike the paid seats that pushed us off Netlify.

1. Cloudflare → **Manage Account → Members → Invite** the client's email (Super Administrator or Administrator).
2. Optionally invite the developer into the client's own account if ownership should move entirely.
3. Repositories: `GEP-Web` is already his; the developer repo stays private.
4. Document the deploy loop: `pnpm build && npx wrangler deploy`.

## Costs

| Item | Cost |
| --- | --- |
| Cloudflare Workers static assets | Free (100k requests/day) |
| HTTPS certificate | Free |
| Domain + Microsoft 365 | Paid by the client |

No hosting badge, no per-seat fee.

## Troubleshooting

| Symptom | Cause / fix |
| --- | --- |
| `code 100117`: hostname already has DNS records | Delete the existing `A`/`CNAME` in Cloudflare, then redeploy |
| `error code: 1042` / empty responses | The deploy pushed no assets; run `pnpm build` before `wrangler deploy` |
| Deep links 404 | `assets.not_found_handling` missing from `wrangler.jsonc` |
| Certificate not issued | Custom domain was just added — wait a minute, then reload |
| Email stopped | A mail record was proxied (orange) or deleted — restore from the table above |
| Old version still showing | Browser cache; bundles are fingerprinted, so hard-refresh |

## Retired setups

- **Netlify** — free-tier badge plus paid collaborator seats. `netlify.toml` removed.
- **Cloudflare Worker, pre-2026** — ran without `wrangler.jsonc` in the repo, so CI
  deployed nothing. The config now lives in the repository.
- **GoDaddy cPanel upload** — the client's plan is Managed WordPress, which cannot
  host arbitrary static files. `deploy/apache/.htaccess` removed.
