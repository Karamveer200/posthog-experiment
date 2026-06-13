export type UserPlan = "anonymous" | "free" | "pro" | "enterprise";

export interface MockUser {
  id: string;
  distinctId: string;
  name: string;
  email: string;
  plan: UserPlan;
  role?: string;
  company?: string;
  signupDate?: string;
  visitCount: number;
  properties: Record<string, string | number | boolean>;
}
