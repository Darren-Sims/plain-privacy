# Analytics (Site Pulse)

Plain Privacy counts visits with Site Pulse, run as a separate Cloudflare Worker (repository `Darren-Sims/site-pulse`). This site uses its **lite** mode: pageviews, time on the page and scroll depth only.

This is a deliberate exception to "no requests to other addresses" in `docs/design.md`: the page loads one script from, and sends one beacon to, the Site Pulse address. Nothing else may leave the site, and the Content Security Policy allows only that one address.

## Turn it on

Analytics is **off by default**. A build contains no tracker unless this is set:

```bash
PUBLIC_PULSE_ORIGIN=https://pulse.plainprivacy.co.uk
```

Set it as an environment variable on the build step of `.github/workflows/deploy.yml` (the deploy workflow does not pass it yet). It must be a bare `https` address with no path. The build then:

- adds `<script defer src="…/s-lite.js">` to every page,
- adds that address, and only that, to `script-src` and `connect-src` in `_headers` and the meta tag,
- still fails on any other address, inline style or inline event handler.

## Before turning it on

1. Merge the `site-pulse` branch `claude/plain-privacy-lite` and let it deploy. That adds `plainprivacy.co.uk` to `SITES` and `LITE_SITES`.
2. In Cloudflare: Workers & Pages, `ds-pulse`, Settings, Domains & Routes, add a **custom domain** `pulse.plainprivacy.co.uk`. (A `pulse.` address on the same domain loses fewer visits to ad blockers than `workers.dev`, and the privacy page can name it.) Do not list it under `routes` in `wrangler.toml`.
3. Set `PUBLIC_PULSE_ORIGIN` and redeploy.
4. Check on a preview URL: the Network tab shows the script and one `/p` request to the Site Pulse address and nothing else, and the Console shows no Content Security Policy errors.
5. Finish the "Counting visits" section of `src/pages/privacy.astro` (the visible TODO).

## What it records for this site

Page address (without anything after a `?`, except `utm_` tags and `ref`), the site the visitor came from, country, device type (phone, tablet or computer), browser and operating system names, time on the page and how far down it was read. A visitor is a hash of a daily secret, their address and their browser, so someone can be counted within a day but not followed between days. The secret is deleted daily. Records are deleted after 25 months.

It records **no** clicks, forms, checklist ticks, search words, sections seen or speed figures, and no region or town. The Worker drops any such event for this site, even if a script sends it. It does nothing at all when the browser sends Do Not Track or Global Privacy Control.
