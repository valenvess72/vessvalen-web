# KF Vess Valen

Website for **KF Vess Valen** (Hagan, near Oslo). The Norwegian line under the name is the tagline: **Kryptogruvedrift, trading og staking** — crypto mining, trading and staking.

The company is in formation. It does not yet hold a MiCA CASP authorisation from Finanstilsynet. The site explains mining, staking and trading, and the risks. It does not promise a return, and it does not take client assets.

The public address is [https://vessvalen.com](https://vessvalen.com). English is the default: `/` redirects to `/en/`.

## Languages

| URL | Language |
| --- | --- |
| `/en/` | English |
| `/es/` | Spanish |
| `/no/` | Norwegian Bokmål (`hreflang` is `nb`) |
| `/zh/` | Simplified Chinese, information only. No offer of services to mainland China |
| `/vi/` | Vietnamese |
| `/ru/` | Russian |

Bulgarian is reserved. To add it later, follow the note at the top of `src/lib/site.ts`: add the locale, a copy file, and register it. Do not publish empty `/bg/` pages.

Every language has Home, Services, About, Contact, Legal, and a Learn index. Guides that are not translated yet link to the English article instead of a broken page.

## Run it on your computer

You need Node.js 22.

```bash
npm ci
npm run dev
```

Open http://127.0.0.1:4187/en/ . The dev server is bound to port **4187**.

To build the files Render will publish:

```bash
npm run build
npm run check
```

`npm run build` writes the site to `dist/`. `npm run check` confirms internal links, canonical URLs, sitemaps, the risk wording, and that the Chinese pages do not invite people in mainland China to sign up.

## Put it on Render as a Static Site

The repo includes `render.yaml`. You can use that file, or type the same settings by hand.

### Option A — Blueprint

1. Push this project to GitHub or GitLab.
2. In the [Render dashboard](https://dashboard.render.com), choose **New → Blueprint**.
3. Connect the repository. Render reads `render.yaml`.
4. Confirm the service name (`vessvalen`) and deploy.

### Option B — by hand

1. In Render, choose **New → Static Site**.
2. Connect the repository and the branch you want to publish.
3. Use these settings:
   - **Build command:** `npm ci && npm run build`
   - **Publish directory:** `dist`
   - **Node version:** 22 (also set by `.node-version` and `NODE_VERSION` in `render.yaml`)
4. Deploy. Render will give you an address like `https://vessvalen.onrender.com`.

The root URL redirects to `/en/`. That redirect is in the built `index.html` and again in `render.yaml`.

## Point vessvalen.com at Render (Domeneshop)

Do this after the first deploy, so you can copy the exact hostname Render shows (it looks like `vessvalen.onrender.com`).

1. In Render, open the static site → **Settings → Custom Domains**.
2. Add **vessvalen.com** and **www.vessvalen.com**.
3. Leave the canonical site as the apex, `https://vessvalen.com`. In Render, set `www` to redirect to the apex if the dashboard offers that. Do not also add a redirect at Domeneshop, or the two can loop.
4. Sign in at [Domeneshop](https://www.domeneshop.no) → the domain **vessvalen.com** → **DNS**.
5. Remove any old `A` or `AAAA` records for the apex (`@`) and for `www`. Render does not use IPv6, and a leftover `AAAA` record can send visitors the wrong way.
6. Apex (`vessvalen.com`):
   - Domeneshop supports **ANAME**. If you add a record on the root that points at a hostname, Domeneshop creates an ANAME for you.
   - Host: `@` (the root). Type: **ANAME**. Value: the `onrender.com` hostname Render shows for this site.
   - In advanced DNS, pick ANAME yourself. A CNAME on the root is not allowed.
7. `www`:
   - Type: **CNAME**. Host: `www`. Value: the same `onrender.com` hostname.
8. Back in Render, wait until both domains show a certificate. DNS can take a few minutes. Use the **Verify** button if it stays on “verifying”.

Use the hostname from your own Render service. Do not copy an IP address from an old guide; Render’s dashboard is the source of truth for the target.

## Logo

The header is text in the poster’s colours: red **KF VESS VALEN**, yellow **Kryptogruvedrift, trading og staking**. The home page shows the glass Bitcoin cube from that poster. To drop in a logo image later, see the comment at the top of `src/components/Logo.astro`.

## What the pages are for

- **Services** describes mining, staking and trading as planned work. Nothing is open, priced, or guaranteed.
- **Learn** holds the ten guides (staking risk, Norwegian tax, how a staking service works, mining in Norway, the three activities compared, Bitcoin staking, starting to trade, Norwegian and European rules, choosing a provider, mining costs).
- **Contact** is a `mailto:` link to contacto@vessvalen.com. There is no form and no server.
- **Legal** states that the company is in formation, has no CASP authorisation, and that the text is information, not advice.

Crypto can go to zero. That warning is in the footer of every page, and again on the service, legal and guide pages.
