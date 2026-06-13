import type { MockUser } from "@/types/user";

/** Mock users for flag targeting demos. In production, distinct IDs come from your auth system. */
export const MOCK_USERS: MockUser[] = [
  {
    id: "anon-001",
    distinctId: "anonymous-visitor",
    name: "Anonymous Visitor",
    email: "",
    plan: "anonymous",
    visitCount: 1,
    properties: {
      is_anonymous: true,
      first_visit: true,
    },
  },
  {
    id: "user-free-001",
    distinctId: "user-free-001",
    name: "Alex Chen",
    email: "alex@example.com",
    plan: "free",
    signupDate: "2025-03-15",
    visitCount: 12,
    properties: {
      plan: "free",
      signup_source: "organic",
      country: "US",
    },
  },
  {
    id: "user-pro-001",
    distinctId: "user-pro-001",
    name: "Jordan Smith",
    email: "jordan@startup.io",
    plan: "pro",
    company: "Startup Inc",
    signupDate: "2024-11-02",
    visitCount: 87,
    properties: {
      plan: "pro",
      signup_source: "referral",
      mrr: 49,
      country: "US",
    },
  },
  {
    id: "user-enterprise-001",
    distinctId: "user-enterprise-001",
    name: "Sam Rivera",
    email: "sam@enterprisecorp.com",
    plan: "enterprise",
    role: "admin",
    company: "Enterprise Corp",
    signupDate: "2024-06-10",
    visitCount: 234,
    properties: {
      plan: "enterprise",
      role: "admin",
      seats: 150,
      mrr: 2500,
      country: "UK",
    },
  },
];

export const DEFAULT_MOCK_USER = MOCK_USERS[0];
