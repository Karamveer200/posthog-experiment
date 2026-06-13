import type { MockUser } from "@/types/user";
import { getPostHogClient } from "./client";

function reloadFeatureFlags(): void {
  getPostHogClient()?.reloadFeatureFlags();
}

export function identifyUser(user: MockUser): void {
  const client = getPostHogClient();
  if (!client) return;

  if (user.plan === "anonymous") {
    return;
  }

  client.identify(user.distinctId, {
    email: user.email,
    name: user.name,
    plan: user.plan,
    ...user.properties,
  });

  reloadFeatureFlags();
}

export function resetIdentity(): void {
  const client = getPostHogClient();
  if (!client) return;

  client.reset();
}

export function getDistinctId(): string | undefined {
  const client = getPostHogClient();
  return client?.get_distinct_id();
}
