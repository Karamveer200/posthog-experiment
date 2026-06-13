"use client";

import { useCallback, useEffect, useState } from "react";
import type { FeatureFlagKey } from "@/types/flags";
import { getPostHogClient } from "@/lib/posthog/client";

interface UseFeatureFlagPayloadResult<T> {
  payload: T | undefined;
  isLoading: boolean;
}

/**
 * Hook for feature flag payloads (remote config).
 *
 * Payloads let you ship config without deploys — banner copy, colors, limits, etc.
 * PostHog dashboard: Feature Flags → add JSON payload to flag definition.
 */
export function useFeatureFlagPayload<T = unknown>(
  flagKey: FeatureFlagKey
): UseFeatureFlagPayloadResult<T> {
  const [payload, setPayload] = useState<T | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);

  const updatePayload = useCallback(() => {
    const client = getPostHogClient();
    if (!client) {
      setIsLoading(false);
      return;
    }

    const p = client.getFeatureFlagPayload(flagKey) as T | undefined;
    setPayload(p);
    setIsLoading(false);
  }, [flagKey]);

  useEffect(() => {
    const client = getPostHogClient();
    if (!client) {
      setIsLoading(false);
      return;
    }

    client.onFeatureFlags(updatePayload);
    updatePayload();
  }, [updatePayload]);

  return { payload, isLoading };
}
