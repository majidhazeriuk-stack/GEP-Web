# Deployment & handover

Everything needed to run, deploy and hand this site over.

## Where everything lives

| Piece | Service | Owner | Notes |
| --- | --- | --- | --- |
| Domain `gepinnovation.co.uk` | GoDaddy | Client | Also holds Microsoft 365 mail records — **never edit those** |
| DNS | GoDaddy | Client | External DNS; only two records point at the site |
| Source code | GitHub `majidhazeriuk-stack/GEP-Web` | Client | Mirror of the developer repo, pushed automatically |
| Build source | GitHub `KelvinBenny/Gepinnovation` | Developer | Private; connected to Netlify |
| Hosting | Netlify project `Gepinnovation` | Developer | `gepinnovation.netlify.app` |
| HTTPS | Netlify (Let's Encrypt) | — | Auto-issued and auto-renewed |
| Email | Microsoft 365 | Client | Independent of this site |

`git push` publishes to **both** GitHub repos (the `origin` remote has two push URLs).

## How a change goes live

```mermaid
flowchart LR
    A[git push] --> B[GitHub]
    B --> C[Netlify build<br/>pnpm build]
    C --> D[dist/ on Netlify CDN]
    D --> E[gepinnovation.co.uk]
```

- **Build command:** `pnpm build` · **Publish directory:** `dist` (from `netlify.toml`)
- **Node 22**, **pnpm 10.18.0** (pinned in `netlify.toml` and `packageManager`)
- Every push to `main` deploys; pull requests get deploy previews.

## Local development

```bash
pnpm install
pnpm dev        # http://localhost:5173
pnpm check      # TypeScript
pnpm build      # dist/
```

A dependency-free preview of the built site: `pnpm build && python3 serve_local.py 8000`.

## DNS at GoDaddy

Only these records point at Netlify:

| Type | Name | Value |
| --- | --- | --- |
| `A` | `@` | `75.2.60.5` |
| `CNAME` | `www` | `gepinnovation.netlify.app` |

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

**Rollback:** restore the `A @` record to the old GoDaddy parking IPs and `www` to
`gepinnovation.co.uk`. Mail records are never touched, so email is unaffected
throughout.

## Handover to the client

The site currently lives in the developer's Netlify account. To move it:

1. Client signs up at <https://app.netlify.com> using `majid@gepinnovation.co.uk` (free plan).
2. **Add new project → Import an existing project → GitHub → `GEP-Web`** (he owns it,
   so he can authorise the Netlify GitHub App himself).
3. Confirm the detected settings: `pnpm build`, publish `dist`.
4. In his project: **Domain management → Add a domain → `gepinnovation.co.uk`**
   (external DNS), then add `www.gepinnovation.co.uk` too and set the primary.
5. Update the `www` **CNAME** at GoDaddy to his project's `*.netlify.app` address.
   The apex `A` record (`75.2.60.5`) stays the same.
6. Wait for the certificate to provision, verify HTTPS and a deep link.
7. Remove the domain / delete the project in the developer account.

### Why not "Transfer project"?

Netlify only allows transferring to a team where the developer is already a member,
and extra members are a paid feature on the Free plan. Re-importing the repo is
free and loses nothing: the site holds no forms, functions or environment
variables — all configuration is in `netlify.toml`.

## Costs

| Item | Cost |
| --- | --- |
| Netlify hosting | Free (100 GB bandwidth / month) |
| HTTPS certificate | Free |
| Domain + Microsoft 365 | Paid by the client |

The **free tier injects a "Powered by Netlify" badge** into the page. It is not
part of the code and cannot be switched off; removing it requires a paid plan
(Personal or Pro).

## Troubleshooting

| Symptom | Cause / fix |
| --- | --- |
| `401 Unauthorized` + "Login Redirect" | Project is private — publish it / disable Edge Access |
| `SSL: no alternative certificate subject name matches` | Certificate not issued yet — publish the site, then *Domain management → HTTPS → Verify DNS* |
| Deep links 404 | `netlify.toml` redirect missing from the deployed commit |
| Build fails on `pnpm install` | Lockfile out of date — run `pnpm install` locally and commit `pnpm-lock.yaml` |
| Site still shows the old build | Netlify build failed; check the deploy log, or redeploy the last good commit |

## Retired

- **Cloudflare Workers** (`gepinnovation.kelvinbenny14.workers.dev`) — previous host.
  `wrangler.jsonc` was removed in commit `ee70d00`. Delete the Worker in the
  Cloudflare dashboard.
