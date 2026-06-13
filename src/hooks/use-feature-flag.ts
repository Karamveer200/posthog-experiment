"use client";

import { useCallback, useEffect, useState } from "react";
import type { FeatureFlagKey } from "@/types/flags";
import { FLAG_FALLBACKS } from "@/types/flags";
import { getPostHogClient } from "@/lib/posthog/client";

type FlagValue = boolean | string;

interface UseFeatureFlagResult {
  value: FlagValue;
  isLoading: boolean;
  isFallback: boolean;
}

/**
 * Hook for client-side feature flag access with loading/fallback states.
 *
 * Avoids layout flicker by:
 * 1. Returning fallback immediately (stable initial render)
 * 2. Updating once PostHog flags load via onFeatureFlags callback
 * 3. isLoading flag lets UI show skeleton instead of wrong variant
 */
export function useFeatureFlag(flagKey: FeatureFlagKey): UseFeatureFlagResult {
  const fallback = FLAG_FALLBACKS[flagKey];
  const [value, setValue] = useState<FlagValue>(fallback);
  const [isLoading, setIsLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(true);

  const updateFlag = useCallback(() => {
    const client = getPostHogClient();
    if (!client) {
      setValue(fallback);
      setIsLoading(false);
      setIsFallback(true);
      return;
    }

    const flagValue = client.getFeatureFlag(flagKey);
    if (flagValue !== undefined && flagValue !== null) {
      setValue(flagValue as FlagValue);
      setIsFallback(false);
    } else {
      setValue(fallback);
      setIsFallback(true);
    }
    setIsLoading(false);
  }, [flagKey, fallback]);

  useEffect(() => {
    const client = getPostHogClient();
    if (!client) {
      setIsLoading(false);
      return;
    }

    // Listen for flag load completion
    client.onFeatureFlags(updateFlag);
    updateFlag();

    return () => {
      // posthog-js doesn't expose offFeatureFlags; safe to leave listener
    };
  }, [updateFlag]);

  return { value, isLoading, isFallback };
}
