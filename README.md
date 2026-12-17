# 1 Stop Property Maintenance website

Next.js 14 (App Router) + Tailwind CSS, deployed to Cloudflare Pages with
[`@cloudflare/next-on-pages`](https://github.com/cloudflare/next-on-pages).

## Pages

| Route | What it is |
|---|---|
| `/` | Landing page |
| `/services/<slug>` | One page per trade, from a shared template: `drywall`, `remodel`, `carpentry`, `electrical`, `flooring`, `hvac`, `painting`, `power-washing`, `tiling` |
| `/estimate` | Free estimate form (`?service=<slug>` pre-selects a trade) |
| `POST /api/estimate` | Validates the form and emails it through Resend (edge runtime) |

The template pages from the original starter (`/about`, `/blogs`, `/contact`,
`/pricing`, `/signin`, …) are still in `src/app/(site)` but are not linked
from the site.

## Editing content

Copy and business facts live in data files, not in the components:

- `src/data/site.ts`: business name, phone, email, address, hours, trades
- `src/data/home.ts`: landing page copy and FAQ
- `src/data/services.ts`: the service pages (one object per trade)
- `src/data/reviews.ts`: Google rating and reviews

Sections without real content stay hidden: reviews (until a rating or a review
is added), business hours (until `business.hours` has lines) and "Recent work"
photos on service pages (until a page's `projects.items` has photos).

## Develop

```bash
yarn install        # or npm install
yarn dev            # http://localhost:3000
yarn build          # production build
yarn lint
```

Build for Cloudflare Pages locally:

```bash
npx @cloudflare/next-on-pages@1   # output: .vercel/output/static
```

## Environment variables (estimate form)

Set these in Cloudflare Pages → the project → Settings → Variables and Secrets,
for Production (and Preview if you want previews to send mail). Store the API
key as a secret. Never commit them; for local testing put them in
`.env.local`, which git ignores.

| Variable | Value |
|---|---|
| `RESEND_API_KEY` | API key from [Resend](https://resend.com) |
| `ESTIMATE_TO_EMAIL` | Optional. Where estimate requests go. Defaults to the business email in `src/data/site.ts` (`info@call1stop.com`). Separate several addresses with commas. |
| `ESTIMATE_FROM_EMAIL` | Sender on a domain verified in Resend, e.g. `1 Stop Website <estimates@call1stop.com>` |

If `RESEND_API_KEY` or `ESTIMATE_FROM_EMAIL` is missing, `POST /api/estimate` responds `503` and the form
asks the visitor to call instead. The API only reports success after Resend
accepts the email; any other outcome keeps the visitor's answers on screen and
shows the phone number.

Limits: up to 5 photos and 10 MB in total, checked in the browser and on the
server. The form also has a hidden spam-trap field.
