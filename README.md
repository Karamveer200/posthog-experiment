# PostHog AB Testing Lab

A focused Next.js 15 playground for **PostHog feature flags** and **A/B experiments**, with a SkyElite premium private jet landing page as the homepage demo.

## Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS** + **shadcn/ui**
- **posthog-js** (client-side)
- **posthog-node** (server-side)

## Quick Start

```bash
npm install
cp .env.example .env.local
# Add your PostHog Project API Key to NEXT_PUBLIC_POSTHOG_KEY
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the SkyElite homepage. Use the nav links or sidebar to reach `/flags` and `/experiments`.

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_POSTHOG_KEY` | Yes | PostHog Project API Key |
| `NEXT_PUBLIC_POSTHOG_HOST` | Yes | PostHog ingest host (default: `https://us.i.posthog.com`) |

## Pages

| Route | Description |
|-------|-------------|
| `/` | SkyElite premium private jet hero (video background) |
| `/flags` | Feature flag demos — boolean, multivariate, and payload |
| `/experiments` | Three A/B experiments with exposure + conversion tracking |

## Feature Flag Setup

Create these flags in PostHog (keys must match exactly):

| Flag Key | Type | Variants |
|----------|------|----------|
| `new_checkout_flow` | Boolean | — |
| `ai_recommendations_enabled` | Boolean | — |
| `checkout_button_copy` | Multivariate | control, variant_a, variant_b |
| `pricing_page_redesign` | Multivariate | control, variant_a, variant_b |
| `onboarding_variant` | Multivariate | control, variant_a, variant_b |
| `premium_banner_copy` | Multivariate + Payload | control, variant_a, variant_b |

## Experiment Setup

Link each multivariate flag to an Experiment in PostHog:

1. **Checkout Button Copy** — primary metric: `checkout_completed`
2. **Pricing Page Layout** — primary metric: `plan_selected`
3. **Onboarding Flow** — primary metric: `onboarding_completed`

See `/experiments` for conversion events and PostHog configuration guidance.

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # SkyElite homepage
│   ├── flags/                # Feature flags demo
│   ├── experiments/          # A/B testing demo
│   └── api/posthog/          # Server-side capture + flag evaluation
├── components/
│   ├── layout/               # Sidebar, app shell
│   ├── shared/               # Event log, checklists
│   └── ui/                   # shadcn/ui
├── lib/posthog/              # Client, server, flags, experiments
├── hooks/                    # useFeatureFlag, useExperimentVariant
└── types/                    # Events and flags
```

## Scripts

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint
```

## License

MIT
