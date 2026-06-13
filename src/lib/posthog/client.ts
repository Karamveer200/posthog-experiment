import posthog from "posthog-js";

/**
 * Browser-only PostHog client singleton.
 *
 * Why singleton: PostHog maintains internal state (distinct ID, feature flags, session).
 * Multiple instances would split user identity and corrupt experiment data.
 *
 * PostHog dashboard: Project Settings → Project API Key
 */
let isInitialized = false;

export function initPostHogClient(): typeof posthog | null {
  if (typeof window === "undefined") return null;
  if (isInitialized) return posthog;

  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com";

  if (!key) {
    if (process.env.NODE_ENV === "development") {
      console.warn(
        "[PostHog] NEXT_PUBLIC_POSTHOG_KEY is missing. Events will be logged locally only."
      );
    }
    return null;
  }

  posthog.init(key, {
    api_host: host,
    // Manual pageview capture for App Router (see PostHogPageView)
    capture_pageview: false,
    capture_pageleave: true,
    // Persist flags across sessions for consistent experiment assignment
    persistence: "localStorage+cookie",
    disable_session_recording: false,
    // Mask sensitive inputs in replays
    session_recording: {
      maskAllInputs: true,
      maskTextSelector: "[data-ph-mask]",
    },
    loaded: (ph) => {
      if (process.env.NODE_ENV === "development") {
        ph.debug(true);
      }
    },
  });

  isInitialized = true;
  return posthog;
}

/** Safe accessor — returns null on server or when not initialized */
export function getPostHogClient(): typeof posthog | null {
  if (typeof window === "undefined") return null;
  if (!isInitialized) return initPostHogClient();
  return posthog;
}
