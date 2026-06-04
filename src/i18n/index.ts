import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { LANGUAGE_STORAGE_KEY, isAppLanguage } from "./languages";

import enCommon from "@/locales/en/common.json";
import enModals from "@/locales/en/modals.json";
import enDashboard from "@/locales/en/dashboard.json";
import enPaymentPlan from "@/locales/en/paymentPlan.json";
import enSettings from "@/locales/en/settings.json";
import enLanding from "@/locales/en/landing.json";
import enPricing from "@/locales/en/pricing.json";
import enAuth from "@/locales/en/auth.json";
import enCampaign from "@/locales/en/campaign.json";
import enTerms from "@/locales/en/terms.json";
import enEmails from "@/locales/en/emails.json";
import enFeatures from "@/locales/en/features.json";

import csCommon from "@/locales/cs/common.json";
import csModals from "@/locales/cs/modals.json";
import csDashboard from "@/locales/cs/dashboard.json";
import csPaymentPlan from "@/locales/cs/paymentPlan.json";
import csSettings from "@/locales/cs/settings.json";
import csLanding from "@/locales/cs/landing.json";
import csPricing from "@/locales/cs/pricing.json";
import csAuth from "@/locales/cs/auth.json";
import csCampaign from "@/locales/cs/campaign.json";
import csTerms from "@/locales/cs/terms.json";
import csEmails from "@/locales/cs/emails.json";
import csFeatures from "@/locales/cs/features.json";

function detectInitialLanguage(): string {
  if (typeof window === "undefined") return "en";
  const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
  if (stored && isAppLanguage(stored)) return stored;
  const browser = navigator.language.toLowerCase();
  if (browser.startsWith("cs")) return "cs";
  return "en";
}

void i18n.use(initReactI18next).init({
  resources: {
    en: {
      common: enCommon,
      modals: enModals,
      dashboard: enDashboard,
      paymentPlan: enPaymentPlan,
      settings: enSettings,
      landing: enLanding,
      pricing: enPricing,
      auth: enAuth,
      campaign: enCampaign,
      terms: enTerms,
      emails: enEmails,
      features: enFeatures,
    },
    cs: {
      common: csCommon,
      modals: csModals,
      dashboard: csDashboard,
      paymentPlan: csPaymentPlan,
      settings: csSettings,
      landing: csLanding,
      pricing: csPricing,
      auth: csAuth,
      campaign: csCampaign,
      terms: csTerms,
      emails: csEmails,
      features: csFeatures,
    },
  },
  lng: detectInitialLanguage(),
  fallbackLng: "en",
  supportedLngs: ["en", "cs"],
  defaultNS: "common",
  ns: ["common", "modals", "dashboard", "paymentPlan", "settings", "landing", "pricing", "auth", "campaign", "terms", "emails", "features"],
  interpolation: { escapeValue: false },
});

i18n.on("languageChanged", (lng) => {
  if (typeof document !== "undefined") {
    document.documentElement.lang = lng;
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lng);
  }
});

export default i18n;
