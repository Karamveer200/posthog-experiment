/**
 * Event taxonomy for PostHog AB Testing Lab (flags + experiments only).
 *
 * Conventions:
 * - lowercase snake_case event names
 * - action-based naming (verb_noun pattern)
 * - consistent property keys across related events
 */

export const EVENT_NAMES = {
  PAGE_VIEWED: "page_viewed",

  CHECKOUT_BUTTON_VIEWED: "checkout_button_viewed",
  CHECKOUT_BUTTON_CLICKED: "checkout_button_clicked",
  CHECKOUT_STARTED: "checkout_started",
  CHECKOUT_COMPLETED: "checkout_completed",

  PRICING_PAGE_VIEWED: "pricing_page_viewed",
  PLAN_SELECTED: "plan_selected",
  UPGRADE_CLICKED: "upgrade_clicked",
  PAYMENT_STARTED: "payment_started",

  ONBOARDING_STARTED: "onboarding_started",
  ONBOARDING_STEP_COMPLETED: "onboarding_step_completed",
  ONBOARDING_COMPLETED: "onboarding_completed",
  ONBOARDING_DROPPED_OFF: "onboarding_dropped_off",

  EXPERIMENT_EXPOSURE: "experiment_exposure",
  SERVER_EVENT_CAPTURED: "server_event_captured",
} as const;

export type EventName = (typeof EVENT_NAMES)[keyof typeof EVENT_NAMES];

export interface BaseEventProperties {
  user_id?: string;
  plan?: string;
  experiment_variant?: string;
  feature_flag_value?: string | boolean;
  source?: string;
  page?: string;
  browser_context?: string;
  timestamp?: string;
  mock_revenue?: number;
  [key: string]: string | number | boolean | undefined;
}

export interface ExperimentExposureProperties extends BaseEventProperties {
  experiment_key: string;
  variant: string;
}

export interface CheckoutEventProperties extends BaseEventProperties {
  experiment_key?: string;
  button_copy?: string;
}

export interface PricingEventProperties extends BaseEventProperties {
  experiment_key?: string;
  layout_variant?: string;
  plan_name?: string;
  plan_price?: number;
}

export interface OnboardingEventProperties extends BaseEventProperties {
  experiment_key?: string;
  flow_variant?: string;
  step_number?: number;
  step_name?: string;
}

export type EventProperties =
  | BaseEventProperties
  | ExperimentExposureProperties
  | CheckoutEventProperties
  | PricingEventProperties
  | OnboardingEventProperties;
