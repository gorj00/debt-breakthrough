import { useTranslation } from "react-i18next";

type WelcomeEmailProps = {
  name?: string;
};

export function WelcomeEmail({ name = "there" }: WelcomeEmailProps) {
  const { t } = useTranslation("emails");
  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 560, margin: "0 auto" }}>
      <p>{t("welcome.greeting", { name })}</p>
      <p>{t("welcome.body")}</p>
      <p>
        <strong>{t("welcome.cta")}</strong>
      </p>
    </div>
  );
}

export default WelcomeEmail;
