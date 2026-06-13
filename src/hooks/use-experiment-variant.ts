"use client";

import { useEffect, useRef } from "react";
import type { FeatureFlagKey } from "@/types/flags";
import { FLAG_FALLBACKS } from "@/types/flags";
import { trackExperimentExposure } from "@/lib/posthog/experiments";
import { useFeatureFlag } from "./use-feature-flag";

interface UseExperimentVariantResult {
  variant: string;
  isLoading: boolean;
  isFallback: boolean;
}

/**
 * Hook combining feature flag variant access + one-time exposure tracking.
 *
 * Exposure is tracked once per page load (sessionStorage dedup).
 * Returns string variant for multivariate experiments.
 */
export function useExperimentVariant(flagKey: FeatureFlagKey): UseExperimentVariantResult {
  const { value, isLoading, isFallback } = useFeatureFlag(flagKey);
  const exposureTracked = useRef(false);

  const fallback = FLAG_FALLBACKS[flagKey];
  const variant = typeof value === "string" ? value : String(value ?? fallback);

  useEffect(() => {
    if (isLoading || exposureTracked.current) return;

    exposureTracked.current = true;
    trackExperimentExposure(flagKey, variant);
  }, [flagKey, variant, isLoading]);

  return { variant, isLoading, isFallback };
}
