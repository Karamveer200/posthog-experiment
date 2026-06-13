"use client";

import { PageHeader } from "@/components/layout/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { EventLogPanel } from "@/components/shared/event-log-panel";
import { ExplanationPanel } from "@/components/shared/explanation-panel";
import { PostHogChecklist } from "@/components/shared/posthog-checklist";
import { CodeSnippet } from "@/components/shared/code-snippet";
import { useFeatureFlag } from "@/hooks/use-feature-flag";
import { useFeatureFlagPayload } from "@/hooks/use-feature-flag-payload";
import { useAppContext } from "@/components/providers/app-provider";
import { FEATURE_FLAGS } from "@/types/flags";
import type { PremiumBannerPayload } from "@/types/flags";
import { getDistinctId } from "@/lib/posthog/identity";

function FlagDemo({
  flagKey,
  label,
  type,
}: {
  flagKey: (typeof FEATURE_FLAGS)[keyof typeof FEATURE_FLAGS];
  label: string;
  type: "boolean" | "multivariate" | "payload";
}) {
  const { value, isLoading, isFallback } = useFeatureFlag(flagKey);
  const { payload, isLoading: payloadLoading } =
    useFeatureFlagPayload<PremiumBannerPayload>(
      flagKey === FEATURE_FLAGS.PREMIUM_BANNER_COPY
        ? flagKey
        : FEATURE_FLAGS.PREMIUM_BANNER_COPY,
    );

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium">{label}</CardTitle>
          <Badge variant="outline">{type}</Badge>
        </div>
        <CardDescription>
          <code className="text-xs">{flagKey}</code>
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-8 w-full" />
        ) : (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Value:</span>
              <Badge variant={isFallback ? "secondary" : "default"}>
                {String(value)}
              </Badge>
              {isFallback && (
                <Badge variant="outline" className="text-xs">
                  fallback
                </Badge>
              )}
            </div>
            {type === "payload" &&
              flagKey === FEATURE_FLAGS.PREMIUM_BANNER_COPY && (
                <div className="mt-3 rounded-md border bg-muted/50 p-3">
                  {payloadLoading ? (
                    <Skeleton className="h-16 w-full" />
                  ) : payload ? (
                    <div className="space-y-1 text-sm">
                      <p className="font-semibold">{payload.headline}</p>
                      <p className="text-muted-foreground">
                        {payload.subheadline}
                      </p>
                      <Badge>{payload.cta_text}</Badge>
                    </div>
                  ) : (
                    <p className="text-xs text-muted-foreground">
                      No payload — add JSON payload in PostHog flag settings
                    </p>
                  )}
                </div>
              )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function FlagsPage() {
  const { currentUser } = useAppContext();
  const distinctId =
    typeof window !== "undefined" ? getDistinctId() : undefined;

  const allFlags = Object.values(FEATURE_FLAGS);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Feature Flags"
        description="Boolean flags, multivariate variants, and remote config payloads with loading states and fallbacks."
        badge="Flags"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Current User</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>
              <span className="text-muted-foreground">Name:</span>{" "}
              {currentUser.name}
            </p>
            <p>
              <span className="text-muted-foreground">Plan:</span>{" "}
              <Badge variant="outline">{currentUser.plan}</Badge>
            </p>
            <p>
              <span className="text-muted-foreground">Distinct ID:</span>{" "}
              <code className="text-xs">{distinctId ?? "loading..."}</code>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Active Flag Keys</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {allFlags.map((key) => (
                <Badge key={key} variant="secondary">
                  {key}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <FlagDemo
          flagKey={FEATURE_FLAGS.NEW_CHECKOUT_FLOW}
          label="New Checkout Flow"
          type="boolean"
        />
        <FlagDemo
          flagKey={FEATURE_FLAGS.PRICING_PAGE_REDESIGN}
          label="Pricing Page Redesign"
          type="multivariate"
        />
        <FlagDemo
          flagKey={FEATURE_FLAGS.AI_RECOMMENDATIONS_ENABLED}
          label="AI Recommendations"
          type="boolean"
        />
        <FlagDemo
          flagKey={FEATURE_FLAGS.ONBOARDING_VARIANT}
          label="Onboarding Variant"
          type="multivariate"
        />
        <FlagDemo
          flagKey={FEATURE_FLAGS.PREMIUM_BANNER_COPY}
          label="Premium Banner Copy"
          type="payload"
        />
        <FlagDemo
          flagKey={FEATURE_FLAGS.CHECKOUT_BUTTON_COPY}
          label="Checkout Button Copy"
          type="multivariate"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ExplanationPanel>
          <p>
            Feature flags let you ship code behind toggles and run multivariate
            tests. PostHog evaluates flags based on the user&apos;s distinct ID
            and person properties (like plan).
          </p>
          <p className="mt-2">
            <strong>Boolean flags</strong> return true/false.{" "}
            <strong>Multivariate flags</strong> return string variants (control,
            variant_a, variant_b). <strong>Payloads</strong> attach JSON config
            to flag values for remote configuration.
          </p>
        </ExplanationPanel>

        <PostHogChecklist
          items={[
            "Create flags: new_checkout_flow (boolean), pricing_page_redesign (multivariate)",
            "Add variants: control, variant_a, variant_b for multivariate flags",
            "Set rollout % per variant for gradual rollouts",
            "Add release conditions targeting by person property 'plan'",
            "Attach JSON payload to premium_banner_copy flag",
            "Use Experiments tab to link flags to formal A/B tests",
          ]}
        />
      </div>

      <CodeSnippet
        title="useFeatureFlag hook"
        code={`const { value, isLoading, isFallback } = useFeatureFlag(FEATURE_FLAGS.NEW_CHECKOUT_FLOW);

if (isLoading) return <Skeleton />;
if (value) return <NewCheckout />;
return <LegacyCheckout />;`}
      />

      <EventLogPanel />
    </div>
  );
}
