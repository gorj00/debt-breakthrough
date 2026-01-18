// Shared pricing data - Single source of truth for pricing and features
// Changes here reflect in both /pricing and /settings/billing pages

export interface PricingFeature {
  name: string;
  free: string | boolean;
  plus: string | boolean;
  pro: string | boolean;
}

export interface PlanInfo {
  name: string;
  key: "free" | "plus" | "pro";
  monthlyPrice: number;
  yearlyPrice: number;
  description: string;
  popular?: boolean;
}

// Features that should show progress bars with percentage values for visual display
export const progressFeatures: Record<string, { free: number; plus: number; pro: number }> = {
  "Lifetime Plans": { free: 20, plus: 50, pro: 100 },
  "Debts per Plan": { free: 25, plus: 55, pro: 100 },
  "Max Plan Size": { free: 30, plus: 60, pro: 100 },
};

// All features with their availability per tier
export const features: PricingFeature[] = [
  { name: "Snowball and Avalanche Strategy", free: true, plus: true, pro: true },
  { name: "Lifetime Plans", free: "1", plus: "3", pro: "Unlimited - 20/month" },
  { name: "Debts per Plan", free: "3", plus: "7", pro: "40" },
  { name: "Max Plan Size", free: "$25,000", plus: "$150,000", pro: "Unlimited" },
  { name: "Export", free: false, plus: "CSV, PDF", pro: "CSV, PDF, Excel, Google Sheet" },
  { name: "Auto-payment", free: false, plus: true, pro: true },
  { name: "Changing Plan Strategy", free: false, plus: true, pro: true },
  { name: "Custom Payments", free: false, plus: true, pro: true },
  { name: "Plan Snapshots", free: false, plus: true, pro: true },
  { name: "Calendar Sync", free: false, plus: true, pro: true },
  { name: "Individual Debt Amortization", free: false, plus: true, pro: true },
  { name: "Payoff Deadline Budget Calculator", free: false, plus: true, pro: true },
  { name: "Email notifications", free: false, plus: true, pro: true },
  { name: "SMS notifications", free: false, plus: false, pro: true },
  { name: "Multi-currency plan", free: false, plus: false, pro: true },
  { name: "Milestone Rewards", free: false, plus: false, pro: true },
  { name: "Share plan via password", free: false, plus: false, pro: true },
  { name: "Monthly expert consultation", free: false, plus: false, pro: true },
  { name: "AI Dynamic Strategy", free: false, plus: false, pro: true },
];

// Plan definitions
export const plans: PlanInfo[] = [
  {
    key: "free",
    name: "Free",
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: "Get started with basic debt tracking",
  },
  {
    key: "plus",
    name: "Plus",
    monthlyPrice: 15,
    yearlyPrice: 144,
    description: "Perfect for managing multiple debts",
    popular: true,
  },
  {
    key: "pro",
    name: "Pro",
    monthlyPrice: 100,
    yearlyPrice: 960,
    description: "Advanced features for serious debt elimination",
  },
];

// Helper to get price string
export const getPrice = (tierKey: "free" | "plus" | "pro", isYearly: boolean): string => {
  const plan = plans.find(p => p.key === tierKey);
  if (!plan || tierKey === "free") return "Free";
  return `$${isYearly ? plan.yearlyPrice : plan.monthlyPrice}`;
};

// Helper to get features for a specific tier (for compact display)
export const getFeaturesForTier = (tierKey: "free" | "plus" | "pro"): string[] => {
  return features
    .filter(f => {
      const value = f[tierKey];
      return value === true || (typeof value === "string" && value !== "false");
    })
    .map(f => {
      const value = f[tierKey];
      if (typeof value === "string") {
        return `${f.name} (${value})`;
      }
      return f.name;
    });
};

// Get features unique to a tier (not in previous tier) for compact display
export const getUniqueFeatures = (tierKey: "free" | "plus" | "pro"): string[] => {
  if (tierKey === "free") {
    return getFeaturesForTier("free");
  }
  
  const previousTier = tierKey === "plus" ? "free" : "plus";
  const currentFeatures = getFeaturesForTier(tierKey);
  const previousFeatures = getFeaturesForTier(previousTier);
  
  // For features that exist in both but with different values, show them
  return features
    .filter(f => {
      const currentValue = f[tierKey];
      const prevValue = f[previousTier];
      
      // Feature newly available in this tier
      if ((currentValue === true || typeof currentValue === "string") && 
          (prevValue === false || prevValue === undefined)) {
        return true;
      }
      
      // Feature has upgraded value
      if (typeof currentValue === "string" && typeof prevValue === "string" && currentValue !== prevValue) {
        return true;
      }
      
      return false;
    })
    .map(f => {
      const value = f[tierKey];
      if (typeof value === "string") {
        return `${f.name} (${value})`;
      }
      return f.name;
    });
};
