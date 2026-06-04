// Shared pricing data - Single source of truth for pricing tiers and feature availability
// Display strings come from pricing.json via translatePricingFeature()

import type { TFunction } from "i18next";
import i18n from "@/i18n";

/** Converts $ amounts in shared pricing strings to Kč when the UI language is Czech. */
export function localizePricingMoneyText(text: string, language = i18n.language): string {
  if (!language?.startsWith("cs")) return text;
  return text
    .replace(/\$([\d,]+)/g, (_, digits: string) => `${digits.replace(/,/g, " ")} Kč`)
    .replace(/\$/g, "Kč");
}

export function formatPlanPriceAmount(amount: number, language = i18n.language): string {
  if (language?.startsWith("cs")) {
    return `${amount.toLocaleString("cs-CZ")} Kč`;
  }
  return `$${amount}`;
}

const UNLIMITED_VALUE = "Unlimited";
const UNLIMITED_PER_MONTH_VALUE = "Unlimited - 20/month";

/** Localizes tier limit strings; per-language amounts live in pricing.featureLimits. */
export function formatPricingFeatureValue(
  t: TFunction<"pricing">,
  value: string,
  nameKey: PricingFeatureKey,
  tierKey: "free" | "plus" | "pro",
  language = i18n.language,
): string {
  if (value === UNLIMITED_VALUE) return t("featureValues.unlimited");
  if (value === UNLIMITED_PER_MONTH_VALUE) return t("featureValues.unlimitedPerMonth");

  const localized = t(`featureLimits.${nameKey}.${tierKey}`, { defaultValue: "" });
  if (localized) return localized;

  return localizePricingMoneyText(value, language);
}

export type PricingFeatureKey =
  | "snowballAvalanche"
  | "lifetimePlans"
  | "debtsPerPlan"
  | "maxPlanSize"
  | "export"
  | "autoPayment"
  | "changingStrategy"
  | "customPayments"
  | "planSnapshots"
  | "calendarSync"
  | "amortization"
  | "deadlineCalculator"
  | "emailNotifications"
  | "smsNotifications"
  | "multiCurrency"
  | "milestoneRewards"
  | "sharePlan"
  | "expertConsultation"
  | "aiDynamic";

export interface PricingFeature {
  nameKey: PricingFeatureKey;
  free: string | boolean;
  plus: string | boolean;
  pro: string | boolean;
}

export interface PlanInfo {
  key: "free" | "plus" | "pro";
  monthlyPrice: number;
  yearlyPrice: number;
  popular?: boolean;
}

export function translatePricingFeature(t: TFunction<"pricing">, nameKey: PricingFeatureKey): string {
  return t(`features.${nameKey}`);
}

export function translatePlanName(t: TFunction<"pricing">, key: PlanInfo["key"]): string {
  return t(`plans.${key}.name`);
}

export function translatePlanDescription(t: TFunction<"pricing">, key: PlanInfo["key"]): string {
  return t(`plans.${key}.description`);
}

export function translatePlanCardDescription(t: TFunction<"pricing">, key: PlanInfo["key"]): string {
  return t(`plans.${key}.cardDescription`);
}

// Features that should show progress bars with percentage values for visual display
export const progressFeatures: Partial<
  Record<PricingFeatureKey, { free: number; plus: number; pro: number }>
> = {
  lifetimePlans: { free: 20, plus: 50, pro: 100 },
  debtsPerPlan: { free: 25, plus: 55, pro: 100 },
  maxPlanSize: { free: 30, plus: 60, pro: 100 },
};

// All features with their availability per tier
export const features: PricingFeature[] = [
  { nameKey: "snowballAvalanche", free: true, plus: true, pro: true },
  { nameKey: "lifetimePlans", free: "1", plus: "3", pro: "Unlimited - 20/month" },
  { nameKey: "debtsPerPlan", free: "3", plus: "7", pro: "40" },
  { nameKey: "maxPlanSize", free: "$50,000", plus: "$500,000", pro: "Unlimited" },
  { nameKey: "export", free: false, plus: "CSV, PDF", pro: "CSV, PDF, Excel, Google Sheet" },
  { nameKey: "autoPayment", free: false, plus: true, pro: true },
  { nameKey: "changingStrategy", free: false, plus: true, pro: true },
  { nameKey: "customPayments", free: false, plus: true, pro: true },
  { nameKey: "planSnapshots", free: false, plus: true, pro: true },
  { nameKey: "calendarSync", free: false, plus: true, pro: true },
  { nameKey: "amortization", free: false, plus: true, pro: true },
  { nameKey: "deadlineCalculator", free: false, plus: true, pro: true },
  { nameKey: "emailNotifications", free: false, plus: true, pro: true },
  { nameKey: "smsNotifications", free: false, plus: false, pro: true },
  { nameKey: "multiCurrency", free: false, plus: false, pro: true },
  { nameKey: "milestoneRewards", free: false, plus: false, pro: true },
  { nameKey: "sharePlan", free: false, plus: false, pro: true },
  { nameKey: "expertConsultation", free: false, plus: false, pro: true },
  { nameKey: "aiDynamic", free: false, plus: false, pro: true },
];

// Plan metadata (USD defaults; locale planPrices override per language)
export const plans: PlanInfo[] = [
  { key: "free", monthlyPrice: 0, yearlyPrice: 0 },
  { key: "plus", monthlyPrice: 15, yearlyPrice: 144, popular: true },
  { key: "pro", monthlyPrice: 100, yearlyPrice: 960 },
];

export type PaidTierKey = "plus" | "pro";

/** Resolves monthly/yearly amounts from pricing.json (cs uses CZK-specific planPrices). */
export function getPlanPricing(
  t: TFunction<"pricing">,
  tierKey: "free" | "plus" | "pro",
): { monthlyPrice: number; yearlyPrice: number } {
  if (tierKey === "free") {
    return { monthlyPrice: 0, yearlyPrice: 0 };
  }
  const plan = plans.find((p) => p.key === tierKey);
  if (!plan) {
    return { monthlyPrice: 0, yearlyPrice: 0 };
  }
  const monthlyPrice = Number(
    t(`planPrices.${tierKey}.monthly`, { defaultValue: plan.monthlyPrice }),
  );
  const yearlyPrice = Number(t(`planPrices.${tierKey}.yearly`, { defaultValue: plan.yearlyPrice }));
  return { monthlyPrice, yearlyPrice };
}

// Helper to get price string
export const getPrice = (
  t: TFunction<"pricing">,
  tierKey: "free" | "plus" | "pro",
  isYearly: boolean,
): string => {
  if (tierKey === "free") return t("priceFree");
  const { monthlyPrice, yearlyPrice } = getPlanPricing(t, tierKey);
  const amount = isYearly ? yearlyPrice : monthlyPrice;
  return formatPlanPriceAmount(amount);
};

// Helper to get features for a specific tier (for compact display)
export const getFeaturesForTier = (
  t: TFunction<"pricing">,
  tierKey: "free" | "plus" | "pro",
): string[] => {
  return features
    .filter((f) => {
      const value = f[tierKey];
      return value === true || (typeof value === "string" && value !== "false");
    })
    .map((f) => {
      const value = f[tierKey];
      const name = translatePricingFeature(t, f.nameKey);
      if (typeof value === "string") {
        return `${name} (${formatPricingFeatureValue(t, value, f.nameKey, tierKey)})`;
      }
      return name;
    });
};

// Get features unique to a tier (not in previous tier) for compact display
export const getUniqueFeatures = (t: TFunction<"pricing">, tierKey: "free" | "plus" | "pro"): string[] => {
  if (tierKey === "free") {
    return getFeaturesForTier(t, "free");
  }

  const previousTier = tierKey === "plus" ? "free" : "plus";
  const currentFeatures = getFeaturesForTier(t, tierKey);
  const previousFeatures = getFeaturesForTier(t, previousTier);

  void currentFeatures;
  void previousFeatures;

  return features
    .filter((f) => {
      const currentValue = f[tierKey];
      const prevValue = f[previousTier];

      if (
        (currentValue === true || typeof currentValue === "string") &&
        (prevValue === false || prevValue === undefined)
      ) {
        return true;
      }

      if (typeof currentValue === "string" && typeof prevValue === "string" && currentValue !== prevValue) {
        return true;
      }

      return false;
    })
    .map((f) => {
      const value = f[tierKey];
      const name = translatePricingFeature(t, f.nameKey);
      if (typeof value === "string") {
        return `${name} (${formatPricingFeatureValue(t, value, f.nameKey, tierKey)})`;
      }
      return name;
    });
};
