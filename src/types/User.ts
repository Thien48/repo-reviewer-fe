export type UserPlan = "Free" | "Pro" | "Enterprise";

export interface User {
  name: string;
  plan: string;
  email: string;
  avatar?: string;
}
