import { useTranslation } from "react-i18next";

type AutoPaymentEmailProps = {
  name?: string;
  debtName?: string;
  amount?: string;
};

export function AutoPaymentEmail({
  name = "there",
  debtName = "—",
  amount = "—",
}: AutoPaymentEmailProps) {
  const { t } = useTranslation("emails");
  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 560, margin: "0 auto" }}>
      <p>{t("autoPayment.greeting", { name })}</p>
      <p>{t("autoPayment.body", { debtName })}</p>
      <p>{t("autoPayment.amount", { amount })}</p>
      <p>
        <strong>{t("autoPayment.cta")}</strong>
      </p>
    </div>
  );
}

export default AutoPaymentEmail;
