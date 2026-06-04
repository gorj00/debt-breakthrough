import { useState } from "react";
import { useTranslation } from "react-i18next";
import { WelcomeEmail } from "./WelcomeEmail";
import { PaymentReminderEmail } from "./PaymentReminderEmail";
import { MonthlySummaryEmail } from "./MonthlySummaryEmail";
import { AutoPaymentEmail } from "./AutoPaymentEmail";

const TEMPLATES = ["welcome", "paymentReminder", "monthlySummary", "autoPayment"] as const;

export function EmailPreview() {
  const { t } = useTranslation("emails");
  const [active, setActive] = useState<(typeof TEMPLATES)[number]>("welcome");

  const body =
    active === "welcome" ? (
      <WelcomeEmail name="Alex" />
    ) : active === "paymentReminder" ? (
      <PaymentReminderEmail name="Alex" debtName="Visa" dueDate="Jun 15" amount="$250" />
    ) : active === "monthlySummary" ? (
      <MonthlySummaryEmail name="Alex" month="May 2026" amount="$420" />
    ) : (
      <AutoPaymentEmail name="Alex" debtName="Visa" amount="$250" />
    );

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-4">
      <h1 className="text-xl font-semibold">{t("preview.title")}</h1>
      <label className="text-sm text-muted-foreground block">
        {t("preview.selectTemplate")}
        <select
          className="mt-1 block w-full border rounded-md px-3 py-2"
          value={active}
          onChange={(e) => setActive(e.target.value as (typeof TEMPLATES)[number])}
        >
          {TEMPLATES.map((key) => (
            <option key={key} value={key}>
              {t(`${key}.subject`)}
            </option>
          ))}
        </select>
      </label>
      <div className="border rounded-lg p-6 bg-card">{body}</div>
    </div>
  );
}

export default EmailPreview;
