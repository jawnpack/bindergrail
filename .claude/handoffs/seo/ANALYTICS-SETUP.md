# Search Console and GA4 setup (one time, about 20 minutes)

Status: **NOT CONFIGURED** as of 2026-12-11. No credentials exist in this repo. The script `bindergrail.com/scripts/search-performance.mjs` is written, offline-tested (`--self-test`, `--demo`) and ready. It stays idle until the steps below are done.

The `news-researcher` runs it. It needs no npm packages. It never writes credentials anywhere.

## Part 1: Google Cloud (shared by both APIs)

1. Go to https://console.cloud.google.com and create a project named `binder-grail-seo` (or reuse one).
2. APIs and Services, Library. Enable **Google Search Console API**. If you want GA4 data, also enable **Google Analytics Data API**.
3. IAM and Admin, Service Accounts, Create service account. Name it `seo-reader`. Skip the optional role and user-access steps (it needs no Cloud role).
4. Open the new service account, Keys, Add key, Create new key, **JSON**. A file downloads.
5. Move that file **outside the repo**, for example `~/.config/binder-grail/seo-reader.json`, and lock it: `chmod 600 ~/.config/binder-grail/seo-reader.json`. Never commit it. (`.gitignore` blocks common key filenames as a backstop.)
6. Copy the service account's email address (looks like `seo-reader@binder-grail-seo.iam.gserviceaccount.com`).

## Part 2: Search Console

1. Open https://search.google.com/search-console. Pick the `bindergrail.com` property.
   - If you have only a URL-prefix property such as `https://bindergrail.com/`, use that string as `GSC_SITE_URL`.
   - Prefer a **Domain property** (`sc-domain:bindergrail.com`): it covers `www`, the apex and all subdomains. Add it via DNS TXT verification if missing.
2. Settings, Users and permissions, Add user. Paste the service-account email. Permission: **Restricted** (read only). Add.
3. Submit `https://bindergrail.com/sitemap.xml` under Sitemaps if it is not there.
4. Subdomains are separate properties unless you use a Domain property. `pocketmoney.bindergrail.com` and `commonrare.bindergrail.com` need their own entries to be pulled.

## Part 3: GA4 (optional but useful for engagement)

1. The site loads analytics through Google Tag Manager `GTM-WB2SCKMX`. An older GA4 id was retired. In https://analytics.google.com, Admin, Property settings, copy the **Property ID** (numbers only) of the property that receives bindergrail.com traffic. Confirm in GTM that a GA4 tag fires there.
2. Admin, Property access management, Add. Paste the same service-account email. Role: **Viewer**.

## Part 4: Run it

```bash
export GOOGLE_APPLICATION_CREDENTIALS="$HOME/.config/binder-grail/seo-reader.json"
export GSC_SITE_URL="sc-domain:bindergrail.com"
export GA4_PROPERTY_ID="123456789"        # optional
cd /Users/jonathanpaek/bindergrail.com/bindergrail.com
node scripts/search-performance.mjs --check              # confirms credentials load, no network
node scripts/search-performance.mjs --days 28            # real pull
```

You can instead put these three lines in `apps/web/.env.local` (the script reads it; that file is git-ignored). Output lands in `.claude/handoffs/research/performance/YYYY-MM-DD.search.md` and `.json`.

## Troubleshooting

| Message | Cause | Fix |
|---|---|---|
| `Search Console refused access` (403) | Service account not added to the property, or `GSC_SITE_URL` does not match the property form exactly | Re-check Part 2. `sc-domain:` for Domain properties, full URL with trailing slash for URL-prefix |
| `Token request failed ... invalid_grant` | Clock skew, or key deleted | Sync the system clock; create a new key |
| `GA4 error 403` | Not added as Viewer, or wrong property id | Re-check Part 3 |
| `GA4 error 403 ... API has not been used` | Data API not enabled in the project | Enable it in Part 1 step 2 |
| Empty rows | New site or no impressions in the window | Wait; GSC lags 2 to 3 days and needs impressions to report |

## Notes

- Read-only scopes only (`webmasters.readonly`, `analytics.readonly`). The script cannot change anything in either product.
- Search Console keeps 16 months of history, so a late start loses nothing already collected, but pulling monthly and keeping the files in `research/performance/` builds a longer baseline.
- Optional upgrade: schedule the pull weekly with the scheduled-tasks tool once credentials work.
