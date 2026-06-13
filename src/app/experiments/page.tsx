"use client";

import { useState } from "react";
import { PageHeader } from "@/components/layout/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { EventLogPanel } from "@/components/shared/event-log-panel";
import { ExplanationPanel } from "@/components/shared/explanation-panel";
import { PostHogChecklist } from "@/components/shared/posthog-checklist";
import { useExperimentVariant } from "@/hooks/use-experiment-variant";
import { captureExperimentConversion } from "@/lib/posthog/experiments";
import { EVENT_NAMES } from "@/types/events";
import { FEATURE_FLAGS, FLAG_VARIANTS } from "@/types/flags";
import { useAppContext } from "@/components/providers/app-provider";

const CHECKOUT_COPY: Record<string, string> = {
  control: "Start Checkout",
  variant_a: "Continue Securely",
  variant_b: "Buy Now",
};

function CheckoutExperiment() {
  const { variant, isLoading } = useExperimentVariant(
    FEATURE_FLAGS.CHECKOUT_BUTTON_COPY,
  );
  const { currentUser } = useAppContext();
  const [step, setStep] = useState<
    "view" | "clicked" | "started" | "completed"
  >("view");

  const buttonCopy = CHECKOUT_COPY[variant] ?? CHECKOUT_COPY.control;

  if (isLoading) return <Skeleton className="h-48 w-full" />;

  const track = (event: string, extra: Record<string, unknown> = {}) => {
    captureExperimentConversion(
      event,
      FEATURE_FLAGS.CHECKOUT_BUTTON_COPY,
      variant,
      {
        user_id: currentUser.distinctId,
        plan: currentUser.plan,
        button_copy: buttonCopy,
        ...extra,
      },
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Experiment 1: Checkout Button Copy</CardTitle>
        <CardDescription>
          Flag: <code>checkout_button_copy</code> · Variant:{" "}
          <Badge>{variant}</Badge>
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-lg border bg-muted/30 p-8 text-center">
          <p className="mb-4 text-sm text-muted-foreground">
            Your cart total: $49.00
          </p>
          <Button
            size="lg"
            onClick={() => {
              track(EVENT_NAMES.CHECKOUT_BUTTON_CLICKED);
              setStep("clicked");
            }}
          >
            {buttonCopy}
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              track(EVENT_NAMES.CHECKOUT_BUTTON_VIEWED);
              setStep("view");
            }}
          >
            Track: button_viewed
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              track(EVENT_NAMES.CHECKOUT_STARTED);
              setStep("started");
            }}
          >
            Track: checkout_started
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              track(EVENT_NAMES.CHECKOUT_COMPLETED, { mock_revenue: 49 });
              setStep("completed");
            }}
          >
            Track: checkout_completed
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">Last action: {step}</p>
      </CardContent>
    </Card>
  );
}

function PricingExperiment() {
  const { variant, isLoading } = useExperimentVariant(
    FEATURE_FLAGS.PRICING_PAGE_REDESIGN,
  );
  const { currentUser } = useAppContext();

  if (isLoading) return <Skeleton className="h-64 w-full" />;

  const track = (event: string, extra: Record<string, unknown> = {}) => {
    captureExperimentConversion(
      event,
      FEATURE_FLAGS.PRICING_PAGE_REDESIGN,
      variant,
      {
        user_id: currentUser.distinctId,
        plan: currentUser.plan,
        layout_variant: variant,
        ...extra,
      },
    );
  };

  const plans = [
    { name: "Free", price: 0 },
    {
      name: "Pro",
      price: 49,
      recommended: variant === FLAG_VARIANTS.PRICING_PAGE_REDESIGN.VARIANT_A,
    },
    { name: "Enterprise", price: 499 },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Experiment 2: Pricing Page Layout</CardTitle>
        <CardDescription>
          Flag: <code>pricing_page_redesign</code> · Variant:{" "}
          <Badge>{variant}</Badge>
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => track(EVENT_NAMES.PRICING_PAGE_VIEWED)}
        >
          Track: pricing_page_viewed
        </Button>
        <div className="grid gap-4 sm:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-lg border p-4 ${plan.recommended ? "border-primary ring-2 ring-primary/20" : ""}`}
            >
              {plan.recommended && <Badge className="mb-2">Recommended</Badge>}
              {variant === FLAG_VARIANTS.PRICING_PAGE_REDESIGN.VARIANT_B &&
                plan.price > 0 && (
                  <Badge variant="secondary" className="mb-2">
                    Save 20% annually
                  </Badge>
                )}
              <h3 className="font-semibold">{plan.name}</h3>
              <p className="text-2xl font-bold">
                ${plan.price}
                <span className="text-sm font-normal">/mo</span>
              </p>
              <Button
                className="mt-3 w-full"
                variant={plan.recommended ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  track(EVENT_NAMES.PLAN_SELECTED, {
                    plan_name: plan.name,
                    plan_price: plan.price,
                  });
                  track(EVENT_NAMES.UPGRADE_CLICKED, { plan_name: plan.name });
                }}
              >
                Select
              </Button>
            </div>
          ))}
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            track(EVENT_NAMES.PAYMENT_STARTED, { mock_revenue: 49 })
          }
        >
          Track: payment_started
        </Button>
      </CardContent>
    </Card>
  );
}

function OnboardingExperiment() {
  const { variant, isLoading } = useExperimentVariant(
    FEATURE_FLAGS.ONBOARDING_VARIANT,
  );
  const { currentUser } = useAppContext();
  const [step, setStep] = useState(0);

  if (isLoading) return <Skeleton className="h-64 w-full" />;

  const track = (event: string, extra: Record<string, unknown> = {}) => {
    captureExperimentConversion(
      event,
      FEATURE_FLAGS.ONBOARDING_VARIANT,
      variant,
      {
        user_id: currentUser.distinctId,
        plan: currentUser.plan,
        flow_variant: variant,
        ...extra,
      },
    );
  };

  const steps =
    variant === FLAG_VARIANTS.ONBOARDING_VARIANT.VARIANT_A
      ? ["Complete profile", "Choose plan", "Done"]
      : variant === FLAG_VARIANTS.ONBOARDING_VARIANT.VARIANT_B
        ? [
            "AI: Tell us about your goals",
            "AI: Recommended setup",
            "AI: Launch",
          ]
        : ["Step 1: Profile", "Step 2: Preferences", "Step 3: Complete"];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Experiment 3: Onboarding Flow</CardTitle>
        <CardDescription>
          Flag: <code>onboarding_variant</code> · Variant:{" "}
          <Badge>{variant}</Badge>
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            track(EVENT_NAMES.ONBOARDING_STARTED);
            setStep(0);
          }}
        >
          Track: onboarding_started
        </Button>

        <div className="space-y-2">
          {steps.map((s, i) => (
            <div
              key={i}
              className={`rounded-md border p-3 ${i === step ? "border-primary bg-primary/5" : ""}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm">{s}</span>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    track(EVENT_NAMES.ONBOARDING_STEP_COMPLETED, {
                      step_number: i + 1,
                      step_name: s,
                    });
                    setStep(i + 1);
                  }}
                >
                  Complete
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => track(EVENT_NAMES.ONBOARDING_COMPLETED)}
          >
            Track: onboarding_completed
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              track(EVENT_NAMES.ONBOARDING_DROPPED_OFF, {
                step_number: step + 1,
              })
            }
          >
            Track: dropped_off
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function ExperimentsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="A/B Experiments"
        description="Three multivariate experiments with exposure tracking, conversion events, and PostHog configuration guidance."
        badge="Experiments"
      />

      <Tabs defaultValue="checkout">
        <TabsList>
          <TabsTrigger value="checkout">Checkout Copy</TabsTrigger>
          <TabsTrigger value="pricing">Pricing Layout</TabsTrigger>
          <TabsTrigger value="onboarding">Onboarding Flow</TabsTrigger>
        </TabsList>
        <TabsContent value="checkout" className="mt-4">
          <CheckoutExperiment />
        </TabsContent>
        <TabsContent value="pricing" className="mt-4">
          <PricingExperiment />
        </TabsContent>
        <TabsContent value="onboarding" className="mt-4">
          <OnboardingExperiment />
        </TabsContent>
      </Tabs>

      <div className="grid gap-6 lg:grid-cols-2">
        <ExplanationPanel title="Exposure vs Conversion">
          <p>
            <strong>Exposure</strong> fires once when a user sees the experiment
            variant (deduplicated per page load via sessionStorage).{" "}
            <strong>Conversion</strong> events fire on user actions and include{" "}
            <code>experiment_key</code> and <code>variant</code> properties.
          </p>
          <p className="mt-2">
            In PostHog Experiments, link the feature flag, set exposure via
            $feature_flag_called or experiment_exposure, and define conversion
            metrics from the events below.
          </p>
        </ExplanationPanel>

        <PostHogChecklist
          items={[
            "Create multivariate flags: checkout_button_copy, pricing_page_redesign, onboarding_variant",
            "Create Experiments linked to each flag with 3 variants (33/33/34 split)",
            "Set primary metric: checkout_completed, plan_selected, onboarding_completed",
            "Add secondary metrics for funnel analysis",
            "View Experiment Results for statistical significance",
            "Use rollout controls to ship winning variant",
          ]}
        />
      </div>

      <EventLogPanel />
    </div>
  );
}
