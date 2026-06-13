import { PostHog } from "posthog-node";

/**
 * Server-side PostHog client for API routes and Server Components.
 *
 * Why separate from client: posthog-node runs in Node.js, posthog-js in browser.
 * Server capture is useful for backend events, webhooks, and SSR flag evaluation.
 *
 * IMPORTANT: Always call shutdownPostHog() after capture in short-lived contexts
 * (API routes, serverless functions) to flush events before the process exits.
 */

let serverClient: PostHog | null = null;

export function getPostHogServer(): PostHog | null {
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com";

  if (!key) {
    return null;
  }

  if (!serverClient) {
    serverClient = new PostHog(key, {
      host,
      // Batch events for efficiency; flush on shutdown
      flushAt: 1,
      flushInterval: 0,
    });
  }

  return serverClient;
}

/** Flush pending events and shut down — call in API route finally blocks */
export async function shutdownPostHog(): Promise<void> {
  if (serverClient) {
    await serverClient.shutdown();
    serverClient = null;
  }
}
