"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { capturePageView } from "./events";

/**
 * Tracks pageviews on App Router navigation.
 *
 * Why manual capture: Next.js App Router doesn't trigger full page loads.
 * PostHog's automatic pageview capture misses client-side navigations.
 * We listen to pathname changes and fire $pageview on each route change.
 */
export function PostHogPageView(): null {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastUrl = useRef<string>("");

  useEffect(() => {
    if (!pathname) return;

    const url = searchParams?.toString()
      ? `${pathname}?${searchParams.toString()}`
      : pathname;

    // Avoid duplicate pageviews for the same URL
    if (url === lastUrl.current) return;
    lastUrl.current = url;

    capturePageView(window.location.origin + url);
  }, [pathname, searchParams]);

  return null;
}
