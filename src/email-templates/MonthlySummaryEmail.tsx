import { useTranslation } from "react-i18next";

type MonthlySummaryEmailProps = {
  name?: string;
  month?: string;
  amount?: string;
};

export function MonthlySummaryEmail({
  name = "there",
  month = "—",
  amount = "—",
}: MonthlySummaryEmailProps) {
  const { t } = useTranslation("emails");
  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 560, margin: "0 auto" }}>
      <p>{t("monthlySummary.greeting", { name })}</p>
      <p>{t("monthlySummary.body", { month })}</p>
      <p>{t("monthlySummary.interestSaved", { amount })}</p>
      <p>
        <strong>{t("monthlySummary.cta")}</strong>
      </p>
    </div>
  );
}

export default MonthlySummaryEmail;
