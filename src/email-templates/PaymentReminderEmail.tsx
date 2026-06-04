import { useTranslation } from "react-i18next";

type PaymentReminderEmailProps = {
  name?: string;
  debtName?: string;
  dueDate?: string;
  amount?: string;
};

export function PaymentReminderEmail({
  name = "there",
  debtName = "—",
  dueDate = "—",
  amount = "—",
}: PaymentReminderEmailProps) {
  const { t } = useTranslation("emails");
  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 560, margin: "0 auto" }}>
      <p>{t("paymentReminder.greeting", { name })}</p>
      <p>{t("paymentReminder.body", { debtName, dueDate })}</p>
      <p>{t("paymentReminder.amount", { amount })}</p>
      <p>
        <strong>{t("paymentReminder.cta")}</strong>
      </p>
    </div>
  );
}

export default PaymentReminderEmail;
