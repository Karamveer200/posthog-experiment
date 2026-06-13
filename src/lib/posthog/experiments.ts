import { EVENT_NAMES } from "@/types/events";
import type { FeatureFlagKey } from "@/types/flags";
import { captureEvent } from "./events";

/**
 * Experiment exposure tracking with deduplication.
 *
 * WHY deduplicate exposures:
 * - PostHog experiment analysis counts unique users per variant
 * - Firing exposure on every render inflates exposure counts and skews conversion rates
 * - We track once per experiment per page load using sessionStorage
 *
 * PostHog dashboard: Experiments → create experiment linked to feature flag
 * Conversion metrics should include experiment_key + variant properties.
 */

const EXPOSURE_PREFIX = "ph_exposure_";

function hasExposureBeenTracked(experimentKey: string): boolean {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(`${EXPOSURE_PREFIX}${experimentKey}`) === "1";
}

function markExposureTracked(experimentKey: string): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(`${EXPOSURE_PREFIX}${experimentKey}`, "1");
}

export function trackExperimentExposure(
  experimentKey: FeatureFlagKey,
  variant: string,
  extraProperties: Record<string, unknown> = {}
): void {
  if (hasExposureBeenTracked(experimentKey)) return;

  markExposureTracked(experimentKey);

  captureEvent(EVENT_NAMES.EXPERIMENT_EXPOSURE, {
    experiment_key: experimentKey,
    variant,
    feature_flag_value: variant,
    experiment_variant: variant,
    source: "experiment_page",
    ...extraProperties,
  });
}

/** Capture conversion event with experiment context for breakdown analysis */
export function captureExperimentConversion(
  event: string,
  experimentKey: FeatureFlagKey,
  variant: string,
  properties: Record<string, unknown> = {}
): void {
  captureEvent(event, {
    experiment_key: experimentKey,
    experiment_variant: variant,
    feature_flag_value: variant,
    ...properties,
  });
}
