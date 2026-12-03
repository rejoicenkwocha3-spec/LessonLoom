export type PlanId = "free" | "starter" | "plus" | "school";
export type Plan = { id: PlanId; name: string; price: string; tagline: string; limit: number; features: string[]; href?: string; highlight?: boolean };

// Monthly generation allowance per plan. Enforced server-side in /api/generate.
export const PLANS: Plan[] = [
  { id: "free", name: "Free", price: "$0", tagline: "Try LessonLoom with no card.", limit: 10,
    features: ["10 generations per month", "All teacher tools", "Save & revisit your work", "Copy and download results"] },
  { id: "starter", name: "Starter", price: "$47", tagline: "For the teacher who plans every week.", limit: 150,
    href: process.env.NEXT_PUBLIC_SELAR_STARTER_URL,
    features: ["150 generations per month", "All teacher tools", "Unlimited saved history", "Priority generation speed"] },
  { id: "plus", name: "Plus", price: "$57", tagline: "Heavy planning, differentiation and feedback.", limit: 500, highlight: true,
    href: process.env.NEXT_PUBLIC_SELAR_PLUS_URL,
    features: ["500 generations per month", "All teacher tools", "Unlimited saved history", "Priority generation speed", "Early access to new tools"] },
  { id: "school", name: "School", price: "$97", tagline: "For department leads and small schools.", limit: 2000, 
    href: process.env.NEXT_PUBLIC_SELAR_SCHOOL_URL,
    features: ["2,000 generations per month", "All teacher tools", "Unlimited saved history", "Priority support", "Onboarding session"] },
];
export const getPlan = (id: string | null | undefined) => PLANS.find((p) => p.id === id) ?? PLANS[0];
