import type { EventName, EventProperties } from "@/types/events";
import { getPostHogClient } from "./client";

export type EventLogEntry = {
  id: string;
  event: EventName | string;
  properties: Record<string, unknown>;
  timestamp: string;
  source: "client" | "server" | "local";
};

/** Dispatch custom event for the in-app event log UI */
export const EVENT_LOG_DISPATCH = "posthog-lab:event-log";

function dispatchEventLog(entry: Omit<EventLogEntry, "id" | "timestamp">) {
  if (typeof window === "undefined") return;

  const fullEntry: EventLogEntry = {
    ...entry,
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
  };

  window.dispatchEvent(new CustomEvent(EVENT_LOG_DISPATCH, { detail: fullEntry }));
}

/**
 * Capture a typed event to PostHog with consistent base properties.
 *
 * Why properties matter: PostHog insights filter/group by properties.
 * Include experiment_variant and feature_flag_value on conversion events
 * so you can break down results by variant without joining datasets.
 */
export function captureEvent(
  event: EventName | string,
  properties: EventProperties & Record<string, unknown> = {},
  options?: { skipLog?: boolean }
): void {
  const client = getPostHogClient();
  const enriched = {
    ...properties,
    timestamp: properties.timestamp ?? new Date().toISOString(),
    browser_context: properties.browser_context ?? getBrowserContext(),
    page: properties.page ?? (typeof window !== "undefined" ? window.location.pathname : undefined),
  };

  if (client) {
    client.capture(event, enriched);
  } else if (process.env.NODE_ENV === "development") {
    console.log("[PostHog Local]", event, enriched);
  }

  if (!options?.skipLog) {
    dispatchEventLog({
      event,
      properties: enriched as Record<string, unknown>,
      source: client ? "client" : "local",
    });
  }
}

function getBrowserContext(): string {
  if (typeof window === "undefined") return "server";
  const ua = navigator.userAgent;
  if (/Mobile|Android|iPhone/i.test(ua)) return "mobile";
  return "desktop";
}

/** Capture pageview for App Router navigation */
export function capturePageView(url: string): void {
  const client = getPostHogClient();
  if (client) {
    client.capture("$pageview", { $current_url: url });
  }

  dispatchEventLog({
    event: "$pageview",
    properties: { $current_url: url },
    source: client ? "client" : "local",
  });
}
