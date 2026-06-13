/**
 * Typed feature flag constants.
 *
 * Create matching flags in PostHog with these exact keys.
 * Multivariate flags return string variants; boolean flags return true/false.
 */

export const FEATURE_FLAGS = {
  /** Boolean: enables new checkout flow UI */
  NEW_CHECKOUT_FLOW: "new_checkout_flow",
  /** Multivariate: pricing page layout experiment */
  PRICING_PAGE_REDESIGN: "pricing_page_redesign",
  /** Boolean: toggles AI recommendations panel */
  AI_RECOMMENDATIONS_ENABLED: "ai_recommendations_enabled",
  /** Multivariate: onboarding flow experiment */
  ONBOARDING_VARIANT: "onboarding_variant",
  /** Multivariate: premium banner copy test */
  PREMIUM_BANNER_COPY: "premium_banner_copy",
  /** Multivariate: checkout button copy experiment */
  CHECKOUT_BUTTON_COPY: "checkout_button_copy",
} as const;

export type FeatureFlagKey = (typeof FEATURE_FLAGS)[keyof typeof FEATURE_FLAGS];

/** Known variants for multivariate flags — used for fallbacks and type safety */
export const FLAG_VARIANTS = {
  CHECKOUT_BUTTON_COPY: {
    CONTROL: "control",
    VARIANT_A: "variant_a",
    VARIANT_B: "variant_b",
  },
  PRICING_PAGE_REDESIGN: {
    CONTROL: "control",
    VARIANT_A: "variant_a",
    VARIANT_B: "variant_b",
  },
  ONBOARDING_VARIANT: {
    CONTROL: "control",
    VARIANT_A: "variant_a",
    VARIANT_B: "variant_b",
  },
  PREMIUM_BANNER_COPY: {
    CONTROL: "control",
    VARIANT_A: "variant_a",
    VARIANT_B: "variant_b",
  },
} as const;

export type CheckoutButtonVariant =
  (typeof FLAG_VARIANTS.CHECKOUT_BUTTON_COPY)[keyof typeof FLAG_VARIANTS.CHECKOUT_BUTTON_COPY];

export type PricingLayoutVariant =
  (typeof FLAG_VARIANTS.PRICING_PAGE_REDESIGN)[keyof typeof FLAG_VARIANTS.PRICING_PAGE_REDESIGN];

export type OnboardingFlowVariant =
  (typeof FLAG_VARIANTS.ONBOARDING_VARIANT)[keyof typeof FLAG_VARIANTS.ONBOARDING_VARIANT];

export type PremiumBannerVariant =
  (typeof FLAG_VARIANTS.PREMIUM_BANNER_COPY)[keyof typeof FLAG_VARIANTS.PREMIUM_BANNER_COPY];

/** Default fallback values when PostHog is unavailable or flag hasn't loaded */
export const FLAG_FALLBACKS: Record<FeatureFlagKey, boolean | string> = {
  [FEATURE_FLAGS.NEW_CHECKOUT_FLOW]: false,
  [FEATURE_FLAGS.PRICING_PAGE_REDESIGN]: FLAG_VARIANTS.PRICING_PAGE_REDESIGN.CONTROL,
  [FEATURE_FLAGS.AI_RECOMMENDATIONS_ENABLED]: false,
  [FEATURE_FLAGS.ONBOARDING_VARIANT]: FLAG_VARIANTS.ONBOARDING_VARIANT.CONTROL,
  [FEATURE_FLAGS.PREMIUM_BANNER_COPY]: FLAG_VARIANTS.PREMIUM_BANNER_COPY.CONTROL,
  [FEATURE_FLAGS.CHECKOUT_BUTTON_COPY]: FLAG_VARIANTS.CHECKOUT_BUTTON_COPY.CONTROL,
};

/** Remote config payload shape for premium banner copy flag */
export interface PremiumBannerPayload {
  headline: string;
  subheadline: string;
  cta_text: string;
  highlight_color?: string;
}
