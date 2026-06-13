# PostHog Concepts — Feature Flags & Experiments

This document covers the PostHog concepts demonstrated in this lab.

---

## Feature Flags

Feature flags let you ship code behind toggles and control rollout without redeploying.

**Boolean flags** return `true` or `false`. Use for on/off features (e.g. `new_checkout_flow`).

**Multivariate flags** return string variants (e.g. `control`, `variant_a`, `variant_b`). Use for A/B tests and gradual rollouts.

**Payloads** attach JSON config to flag values for remote configuration (e.g. banner copy in `premium_banner_copy`).

### Evaluation

PostHog evaluates flags based on:
- **Distinct ID** — who the user is
- **Person properties** — attributes like `plan` set via `identify()`

Flags load asynchronously. Always provide fallback values and handle `isLoading` state.

### Code patterns

```typescript
const { value, isLoading, isFallback } = useFeatureFlag(FEATURE_FLAGS.NEW_CHECKOUT_FLOW);
const { variant } = useExperimentVariant(FEATURE_FLAGS.CHECKOUT_BUTTON_COPY);
```

Flag constants live in `src/types/flags.ts`. Create matching flags in PostHog with the same keys.

---

## A/B Experiments

An experiment is a formal A/B test linked to a multivariate feature flag. PostHog calculates statistical significance from exposure and conversion events.

### Exposure vs Conversion

**Exposure** — fires once when a user sees a variant (deduplicated per page load via sessionStorage).

**Conversion** — fires on user actions (button click, checkout complete, etc.) and includes `experiment_key` and `variant` properties.

```typescript
captureExperimentConversion(
  EVENT_NAMES.CHECKOUT_COMPLETED,
  FEATURE_FLAGS.CHECKOUT_BUTTON_COPY,
  variant,
  { mock_revenue: 49 }
);
```

### Setting up in PostHog

1. Create a multivariate feature flag with variants
2. Create an Experiment linked to that flag
3. Set exposure event (`experiment_exposure` or `$feature_flag_called`)
4. Define primary conversion metric from `EVENT_NAMES` in `src/types/events.ts`
5. Wait for statistical significance before declaring a winner

---

## Events

Events are named actions with properties. This lab uses a focused taxonomy for experiment metrics:

```
checkout_button_viewed, checkout_button_clicked, checkout_started, checkout_completed
pricing_page_viewed, plan_selected, upgrade_clicked, payment_started
onboarding_started, onboarding_step_completed, onboarding_completed, onboarding_dropped_off
experiment_exposure
```

**Conventions:**
- lowercase snake_case
- include `experiment_variant`, `user_id`, and `plan` on conversion events
- centralize names in `EVENT_NAMES`

---

## Persons & Distinct IDs

Each user has a **distinct ID**. PostHog auto-generates one for anonymous visitors. Call `identify(userId)` after login to link events to a known profile and reload flags for updated targeting.

---

## Client vs Server

| Layer | Package | Use case |
|-------|---------|----------|
| Browser | posthog-js | Pageviews, events, flag hooks |
| API routes | posthog-node | Server-side capture, server flag evaluation |

The `/api/posthog` route demonstrates server-side capture and `getFeatureFlag()` evaluation. Always call `shutdownPostHog()` in serverless contexts to flush batched events.

---

## Architecture Notes

- PostHog init is client-only (`src/lib/posthog/client.ts`)
- Feature flag hooks return fallbacks immediately to prevent layout flicker
- Experiment exposures are deduplicated — one per experiment per page load
- Typed flag and event constants prevent typos across the codebase

See `POSTHOG_CONCEPTS.md` alongside the `/flags` and `/experiments` pages for hands-on demos.
