import { useTranslation } from "react-i18next";

export type SnowballDebtExample = { name: string; amount: string };
export type AvalancheDebtExample = { name: string; apr: string };

function strings(t: (key: string, opts?: { returnObjects: true }) => string, key: string): string[] {
  return t(key, { returnObjects: true }) as string[];
}

export function useCampaignTranslations() {
  const { t } = useTranslation("campaign");

  return {
    t,
    heroParagraphs: strings(t, "hero.paragraphs"),
    heroQuestions: strings(t, "hero.questions"),
    itTellsYouItems: strings(t, "itTellsYou.items"),
    itTellsYouAdaptItems: strings(t, "itTellsYou.adaptItems"),
    whyOwinoNotList: strings(t, "whyOwino.notList"),
    whyOwinoLackList: strings(t, "whyOwino.lackList"),
    whatMakesDifferentNotList: strings(t, "whatMakesDifferent.notList"),
    whatMakesDifferentFeatures: strings(t, "whatMakesDifferent.features"),
    whatMakesDifferentSidebarList: strings(t, "whatMakesDifferent.sidebarList"),
    smartExecutionItems: strings(t, "smartExecution.items"),
    snowballEmotional: strings(t, "strategiesOverview.snowball.emotional"),
    snowballMath: strings(t, "strategiesOverview.snowball.math"),
    avalancheEmotional: strings(t, "strategiesOverview.avalanche.emotional"),
    avalancheMath: strings(t, "strategiesOverview.avalanche.math"),
    aiHybridItems: strings(t, "strategiesOverview.aiHybrid.items"),
    snowballBenefits: strings(t, "snowballDetail.benefits"),
    snowballStep1Examples: t("snowballDetail.step1.examples", { returnObjects: true }) as SnowballDebtExample[],
    snowballStep3Examples: strings(t, "snowballDetail.step3.examples"),
    snowballStep4Items: strings(t, "snowballDetail.step4.items"),
    avalancheBenefits: strings(t, "avalancheDetail.benefits"),
    avalancheStep1Examples: t("avalancheDetail.step1.examples", { returnObjects: true }) as AvalancheDebtExample[],
    avalancheStep4Items: strings(t, "avalancheDetail.step4.items"),
    calendarItems: strings(t, "calendarAmortizationTracking.calendar.items"),
    amortizationItems: strings(t, "calendarAmortizationTracking.amortization.items"),
    trackingMetrics: strings(t, "calendarAmortizationTracking.tracking.metrics"),
    whyNowContext: strings(t, "whyNow.context"),
    whyNowBanksItems: strings(t, "whyNow.banksItems"),
    whyNowPaysForItselfItems: strings(t, "whyNow.paysForItselfItems"),
    pricingFreeFeatures: strings(t, "pricing.free.features"),
    pricingPlusFeatures: strings(t, "pricing.plus.features"),
    pricingProFeatures: strings(t, "pricing.pro.features"),
    pricingEnterpriseFeatures: strings(t, "pricing.enterprise.features"),
    indiegogoRaisingItems: strings(t, "indiegogo.raisingItems"),
    indiegogoSupportersBenefits: strings(t, "indiegogo.supportersBenefits"),
    indiegogoDisclaimer: strings(t, "indiegogo.disclaimer"),
    indiegogoContributionItems: strings(t, "indiegogo.contributionItems"),
    indiegogoClosing: strings(t, "indiegogo.closing"),
    rewardsSmallTeamItems: strings(t, "rewards.smallTeam2500.items"),
    rewardsLargeTeamItems: strings(t, "rewards.largeTeam5000.items"),
    rewardsStrategicItems: strings(t, "rewards.strategic5500.items"),
  };
}
