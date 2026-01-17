import * as React from "react";
import owinoLogo from "@/assets/owino-logo.png";

interface PaymentReminderEmailProps {
  userName?: string;
  debtName?: string;
  paymentAmount?: string;
  dueDate?: string;
  urgency?: "upcoming" | "today" | "overdue";
  daysSinceOverdue?: number;
  minimumPayment?: string;
}

export const PaymentReminderEmail: React.FC<PaymentReminderEmailProps> = ({
  userName = "Sarah",
  debtName = "Chase Credit Card",
  paymentAmount = "$485",
  dueDate = "January 20, 2026",
  urgency = "upcoming",
  daysSinceOverdue = 2,
  minimumPayment = "$125",
}) => {
  const getHeroConfig = () => {
    switch (urgency) {
      case "today":
        return {
          gradient: "linear-gradient(135deg, #f59e0b 0%, #fbbf24 50%, #fcd34d 100%)",
          tagIcon: "⏰",
          tagText: "PAYMENT DUE TODAY",
          title: "Time to Make Your",
          titleAccent: " Payment",
          subtitle: `Hey ${userName}, your payment for ${debtName} is due today.`,
          accentColor: "#f59e0b",
        };
      case "overdue":
        return {
          gradient: "linear-gradient(135deg, #ef4444 0%, #f87171 50%, #fca5a5 100%)",
          tagIcon: "⚠️",
          tagText: "PAYMENT OVERDUE",
          title: "Action Required:",
          titleAccent: " Payment Past Due",
          subtitle: `${userName}, your payment is ${daysSinceOverdue} days overdue. Act now to stay on track.`,
          accentColor: "#ef4444",
        };
      default:
        return {
          gradient: "linear-gradient(135deg, #3b82f6 0%, #60a5fa 50%, #93c5fd 100%)",
          tagIcon: "📅",
          tagText: "PAYMENT REMINDER",
          title: "Payment Coming Up",
          titleAccent: " in 2 Days",
          subtitle: `Hey ${userName}, just a friendly reminder about your upcoming payment.`,
          accentColor: "#3b82f6",
        };
    }
  };

  const config = getHeroConfig();

  return (
    <html>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Payment Reminder - Owino</title>
      </head>
      <body style={styles.body}>
        <table style={styles.wrapper} cellPadding="0" cellSpacing="0" role="presentation">
          <tbody>
            <tr>
              <td align="center">
                <table style={styles.container} cellPadding="0" cellSpacing="0" role="presentation">
                  <tbody>
                    {/* Header */}
                    <tr>
                      <td style={styles.header}>
                        <img src={owinoLogo} alt="Owino" style={styles.logo} />
                      </td>
                    </tr>

                    {/* Hero Section */}
                    <tr>
                      <td style={{...styles.heroWrapper, background: config.gradient}}>
                        <div style={styles.heroPattern}>
                          <div style={styles.heroCircle1}></div>
                          <div style={styles.heroCircle2}></div>
                        </div>
                        
                        <table cellPadding="0" cellSpacing="0" role="presentation" style={styles.heroTable}>
                          <tbody>
                            <tr>
                              <td style={styles.heroContent}>
                                <div style={styles.heroTagline}>
                                  <span style={styles.heroTaglineIcon}>{config.tagIcon}</span>
                                  <span>{config.tagText}</span>
                                </div>
                                <h1 style={styles.heroTitle}>
                                  {config.title}
                                  <span style={styles.heroTitleAccent}>{config.titleAccent}</span>
                                </h1>
                                <p style={styles.heroSubtitle}>
                                  {config.subtitle}
                                </p>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </td>
                    </tr>

                    {/* Main Content */}
                    <tr>
                      <td style={styles.content}>
                        {/* Payment Details Card */}
                        <table style={styles.paymentCard} cellPadding="0" cellSpacing="0" role="presentation">
                          <tbody>
                            <tr>
                              <td style={styles.paymentCardContent}>
                                <div style={styles.paymentHeader}>
                                  <span style={styles.paymentEmoji}>💳</span>
                                  <span style={styles.paymentDebtName}>{debtName}</span>
                                </div>
                                
                                <div style={styles.paymentAmountWrapper}>
                                  <span style={styles.paymentAmountLabel}>Payment Due</span>
                                  <span style={{...styles.paymentAmount, color: config.accentColor}}>{paymentAmount}</span>
                                </div>
                                
                                <div style={styles.paymentDueWrapper}>
                                  <div style={styles.paymentDueIcon}>📅</div>
                                  <div style={styles.paymentDueDetails}>
                                    <span style={styles.paymentDueLabel}>Due Date</span>
                                    <span style={styles.paymentDueDate}>{dueDate}</span>
                                  </div>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>

                        {/* Urgency-specific info boxes */}
                        {urgency === "overdue" && (
                          <table style={styles.warningBox} cellPadding="0" cellSpacing="0" role="presentation">
                            <tbody>
                              <tr>
                                <td style={styles.warningContent}>
                                  <div style={styles.warningHeader}>
                                    <span style={styles.warningIcon}>⚠️</span>
                                    <span style={styles.warningTitle}>Important Notice</span>
                                  </div>
                                  <p style={styles.warningText}>
                                    Your payment is <strong>{daysSinceOverdue} days past due</strong>. To avoid plan recalculation:
                                  </p>
                                  <ul style={styles.warningList}>
                                    <li style={styles.warningListItem}>Pay the full amount of <strong>{paymentAmount}</strong></li>
                                    <li style={styles.warningListItem}>Or at minimum: <strong>{minimumPayment}</strong></li>
                                  </ul>
                                  <p style={styles.warningNote}>
                                    ⚡ If not paid by end of month, this payment will be marked as <strong>Missed</strong> and your plan will be recalculated.
                                  </p>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        )}

                        {urgency === "today" && (
                          <table style={styles.infoBox} cellPadding="0" cellSpacing="0" role="presentation">
                            <tbody>
                              <tr>
                                <td style={styles.infoContent}>
                                  <div style={styles.infoHeader}>
                                    <span style={styles.infoIcon}>💡</span>
                                    <span style={styles.infoTitle}>Quick Tip</span>
                                  </div>
                                  <p style={styles.infoText}>
                                    Making your payment on time keeps your debt-free date on track and maximizes your interest savings!
                                  </p>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        )}

                        {urgency === "upcoming" && (
                          <table style={styles.tipBox} cellPadding="0" cellSpacing="0" role="presentation">
                            <tbody>
                              <tr>
                                <td style={styles.tipContent}>
                                  <div style={styles.tipHeader}>
                                    <span style={styles.tipIcon}>✨</span>
                                    <span style={styles.tipTitle}>Stay Ahead</span>
                                  </div>
                                  <p style={styles.tipText}>
                                    Set up auto-pay to never miss a payment and keep your debt payoff momentum going strong!
                                  </p>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        )}

                        {/* CTA Buttons */}
                        <table cellPadding="0" cellSpacing="0" role="presentation" style={{ width: "100%", marginTop: "28px" }}>
                          <tbody>
                            <tr>
                              <td align="center">
                                <a href="https://owino.app/dashboard" style={{...styles.ctaButton, background: config.gradient}}>
                                  <span style={styles.ctaIcon}>→</span>
                                  {urgency === "overdue" ? "Make Payment Now" : "View Payment Details"}
                                </a>
                              </td>
                            </tr>
                          </tbody>
                        </table>

                        {urgency === "overdue" && (
                          <table cellPadding="0" cellSpacing="0" role="presentation" style={{ width: "100%", marginTop: "12px" }}>
                            <tbody>
                              <tr>
                                <td align="center">
                                  <a href="https://owino.app/dashboard" style={styles.secondaryButton}>
                                    Pay Minimum ({minimumPayment})
                                  </a>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        )}
                      </td>
                    </tr>

                    {/* Footer */}
                    <tr>
                      <td style={styles.footer}>
                        <table cellPadding="0" cellSpacing="0" role="presentation" style={{ width: "100%" }}>
                          <tbody>
                            <tr>
                              <td align="center">
                                <img src={owinoLogo} alt="Owino" style={styles.footerLogo} />
                              </td>
                            </tr>
                            <tr>
                              <td align="center" style={styles.footerTagline}>
                                Your path to financial freedom
                              </td>
                            </tr>
                            <tr>
                              <td align="center" style={styles.copyright}>
                                © {new Date().getFullYear()} Owino. All rights reserved.
                              </td>
                            </tr>
                            <tr>
                              <td align="center" style={styles.legalLinks}>
                                <a href="#" style={styles.legalLink}>Privacy Policy</a>
                                <span style={styles.legalDivider}>•</span>
                                <a href="#" style={styles.legalLink}>Unsubscribe</a>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
          </tbody>
        </table>
      </body>
    </html>
  );
};

const primaryColor = "#22c55e";
const primaryDark = "#16a34a";
const foreground = "#1e293b";
const mutedForeground = "#64748b";
const border = "#e2e8f0";

const styles: Record<string, React.CSSProperties> = {
  body: {
    margin: 0,
    padding: 0,
    backgroundColor: "#f8fafc",
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  wrapper: {
    width: "100%",
    backgroundColor: "#f8fafc",
    padding: "40px 20px",
  },
  container: {
    width: "100%",
    maxWidth: "640px",
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
  },
  header: {
    padding: "24px 32px",
    backgroundColor: "#ffffff",
    borderBottom: `1px solid ${border}`,
    textAlign: "center" as const,
  },
  logo: {
    height: "32px",
    width: "auto",
  },
  heroWrapper: {
    position: "relative" as const,
    padding: "40px 32px",
    overflow: "hidden",
  },
  heroPattern: {
    position: "absolute" as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: "hidden",
    opacity: 0.15,
  },
  heroCircle1: {
    position: "absolute" as const,
    top: "-60px",
    right: "-40px",
    width: "200px",
    height: "200px",
    borderRadius: "50%",
    border: "40px solid white",
  },
  heroCircle2: {
    position: "absolute" as const,
    bottom: "-80px",
    left: "-60px",
    width: "180px",
    height: "180px",
    borderRadius: "50%",
    backgroundColor: "white",
  },
  heroTable: {
    width: "100%",
    position: "relative" as const,
    zIndex: 1,
  },
  heroContent: {
    textAlign: "center" as const,
  },
  heroTagline: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    padding: "8px 16px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: 700,
    color: "white",
    letterSpacing: "1px",
    marginBottom: "16px",
  },
  heroTaglineIcon: {
    fontSize: "14px",
  },
  heroTitle: {
    margin: "0 0 12px 0",
    fontSize: "28px",
    fontWeight: 700,
    color: "#ffffff",
    lineHeight: 1.2,
  },
  heroTitleAccent: {
    display: "block",
    color: "rgba(255, 255, 255, 0.9)",
  },
  heroSubtitle: {
    margin: 0,
    fontSize: "15px",
    color: "rgba(255, 255, 255, 0.9)",
    lineHeight: 1.5,
  },
  content: {
    padding: "32px",
  },
  paymentCard: {
    width: "100%",
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    border: `2px solid ${border}`,
    overflow: "hidden",
  },
  paymentCardContent: {
    padding: "28px",
  },
  paymentHeader: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "24px",
    paddingBottom: "16px",
    borderBottom: `1px solid ${border}`,
  },
  paymentEmoji: {
    fontSize: "24px",
  },
  paymentDebtName: {
    fontSize: "18px",
    fontWeight: 600,
    color: foreground,
  },
  paymentAmountWrapper: {
    textAlign: "center" as const,
    marginBottom: "24px",
  },
  paymentAmountLabel: {
    display: "block",
    fontSize: "13px",
    color: mutedForeground,
    textTransform: "uppercase" as const,
    letterSpacing: "0.5px",
    marginBottom: "8px",
  },
  paymentAmount: {
    display: "block",
    fontSize: "48px",
    fontWeight: 800,
  },
  paymentDueWrapper: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "16px",
    backgroundColor: "#f8fafc",
    borderRadius: "12px",
  },
  paymentDueIcon: {
    fontSize: "20px",
  },
  paymentDueDetails: {
    display: "flex",
    flexDirection: "column" as const,
  },
  paymentDueLabel: {
    fontSize: "12px",
    color: mutedForeground,
  },
  paymentDueDate: {
    fontSize: "15px",
    fontWeight: 600,
    color: foreground,
  },
  warningBox: {
    width: "100%",
    marginTop: "20px",
    backgroundColor: "#fef2f2",
    borderRadius: "12px",
    border: "1px solid #fecaca",
  },
  warningContent: {
    padding: "20px",
  },
  warningHeader: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "12px",
  },
  warningIcon: {
    fontSize: "18px",
  },
  warningTitle: {
    fontSize: "15px",
    fontWeight: 700,
    color: "#dc2626",
  },
  warningText: {
    margin: "0 0 12px 0",
    fontSize: "14px",
    color: "#991b1b",
    lineHeight: 1.5,
  },
  warningList: {
    margin: "0 0 12px 0",
    paddingLeft: "20px",
  },
  warningListItem: {
    fontSize: "14px",
    color: "#991b1b",
    marginBottom: "6px",
  },
  warningNote: {
    margin: 0,
    fontSize: "13px",
    color: "#991b1b",
    padding: "12px",
    backgroundColor: "#fee2e2",
    borderRadius: "8px",
  },
  infoBox: {
    width: "100%",
    marginTop: "20px",
    backgroundColor: "#fffbeb",
    borderRadius: "12px",
    border: "1px solid #fde68a",
  },
  infoContent: {
    padding: "20px",
  },
  infoHeader: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "8px",
  },
  infoIcon: {
    fontSize: "18px",
  },
  infoTitle: {
    fontSize: "15px",
    fontWeight: 600,
    color: "#b45309",
  },
  infoText: {
    margin: 0,
    fontSize: "14px",
    color: "#92400e",
    lineHeight: 1.5,
  },
  tipBox: {
    width: "100%",
    marginTop: "20px",
    backgroundColor: "#eff6ff",
    borderRadius: "12px",
    border: "1px solid #bfdbfe",
  },
  tipContent: {
    padding: "20px",
  },
  tipHeader: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "8px",
  },
  tipIcon: {
    fontSize: "18px",
  },
  tipTitle: {
    fontSize: "15px",
    fontWeight: 600,
    color: "#1d4ed8",
  },
  tipText: {
    margin: 0,
    fontSize: "14px",
    color: "#1e40af",
    lineHeight: 1.5,
  },
  ctaButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "16px 32px",
    color: "#ffffff",
    fontSize: "15px",
    fontWeight: 600,
    textDecoration: "none",
    borderRadius: "10px",
    boxShadow: "0 8px 24px -4px rgba(0, 0, 0, 0.2)",
  },
  ctaIcon: {
    fontSize: "16px",
    fontWeight: 700,
  },
  secondaryButton: {
    display: "inline-block",
    padding: "12px 24px",
    backgroundColor: "transparent",
    color: "#ef4444",
    fontSize: "14px",
    fontWeight: 600,
    textDecoration: "none",
    border: "2px solid #ef4444",
    borderRadius: "10px",
  },
  footer: {
    padding: "32px",
    backgroundColor: "#1e293b",
    textAlign: "center" as const,
  },
  footerLogo: {
    height: "28px",
    width: "auto",
    marginBottom: "12px",
    filter: "brightness(0) invert(1)",
  },
  footerTagline: {
    fontSize: "14px",
    color: "rgba(255, 255, 255, 0.7)",
    paddingBottom: "24px",
  },
  copyright: {
    fontSize: "12px",
    color: "rgba(255, 255, 255, 0.5)",
    paddingBottom: "12px",
  },
  legalLinks: {
    fontSize: "12px",
  },
  legalLink: {
    color: "rgba(255, 255, 255, 0.5)",
    textDecoration: "none",
  },
  legalDivider: {
    color: "rgba(255, 255, 255, 0.3)",
    margin: "0 8px",
  },
};

export default PaymentReminderEmail;
