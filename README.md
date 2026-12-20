# BulgariTech × RocketRide — DevRel proposal

A multi-page proposal from **Kristiyan Velkov / BulgariTech EOOD** to **RocketRide** for a B2B developer-relations partnership, **January – June 2027** (3–6 month ongoing engagement).

It is a commercial proposal. It is not an official RocketRide website.

## Edit the numbers

All copy, prices, plan quantities, the speaking record and the publishing calendar live in [`data/proposal.ts`](data/proposal.ts).

- Change a unit price in `services` and the plan list value, saving and “per euro” figures update themselves.
- Change a quantity in `planLines` the same way. Quantities are **totals for the six-month term**, and each plan includes the previous one.
- Do not add withholding-tax or VAT calculations. Prices stay the gross EUR figures quoted.
- Do not add testimonials, client logos or metrics that are not already in that file.

`data/proposal.test.ts` checks the formulas and the quoted figures. If you change a price on purpose, update the expected totals in that test.

```bash
npm test
```

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Plans live at `/plans`.

```bash
npm run lint
npm run build
```

## Download PDF

On `/plans`, **Export PDF** opens the browser print dialog for the scope comparison. Choose “Save as PDF”.

## Deploy on Vercel

The app is a static Next.js site (App Router). No database, no server actions.

1. Push this repository to GitHub.
2. In Vercel, **Add New Project** and import the repo. Framework preset: **Next.js**. Install and build commands can stay on the defaults (`npm install`, `npm run build`).
3. Optional environment variable: `NEXT_PUBLIC_SITE_URL` = the production origin, with no trailing slash (for canonical and Open Graph URLs). If you skip it, Vercel’s own URL is used.
4. Deploy. `main` deploys to production; other branches get preview URLs.

No secrets are required.

## What’s on `/plans`

Four cumulative plans (Plan 2 Growth recommended at **€9,500/month**), including hands-on workshops in Plan 2, RocketRide 4.0 / MCP / Agent Swarms deliverables, 2027 conference activations, and mailto CTAs to `info.bulgaritech@gmail.com` with RocketRide + Jan–Jun 2027 prefilled.
