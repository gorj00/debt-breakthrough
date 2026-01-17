import * as React from "react";
import owinoLogo from "@/assets/owino-logo.png";

interface MonthlySummaryEmailProps {
  userName?: string;
  monthYear?: string;
  totalPaid?: string;
  paidPayments?: number;
  missedPayments?: number;
  snowballAmount?: string;
  interestSavedThisMonth?: string;
  totalSavedToDate?: string;
  debtsRemaining?: number;
  progressPercent?: number;
}

export const MonthlySummaryEmail: React.FC<MonthlySummaryEmailProps> = ({
  userName = "Sarah",
  monthYear = "December 2025",
  totalPaid = "$2,847",
  paidPayments = 4,
  missedPayments = 0,
  snowballAmount = "$412",
  interestSavedThisMonth = "$89",
  totalSavedToDate = "$1,240",
  debtsRemaining = 3,
  progressPercent = 42,
}) => {
  return (
    <html>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Monthly Summary - Owino</title>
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
                      <td style={styles.heroWrapper}>
                        <div style={styles.heroPattern}>
                          <div style={styles.heroCircle1}></div>
                          <div style={styles.heroCircle2}></div>
                        </div>
                        
                        <table cellPadding="0" cellSpacing="0" role="presentation" style={styles.heroTable}>
                          <tbody>
                            <tr>
                              <td style={styles.heroContent}>
                                <div style={styles.heroTagline}>
                                  <span style={styles.heroTaglineIcon}>📊</span>
                                  <span>MONTHLY RECAP</span>
                                </div>
                                <h1 style={styles.heroTitle}>
                                  Your {monthYear}
                                  <span style={styles.heroTitleAccent}> Progress Report</span>
                                </h1>
                                <p style={styles.heroSubtitle}>
                                  Great work, {userName}! Here's how you performed this month.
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
                        {/* Summary Stats Grid */}
                        <table style={styles.statsGrid} cellPadding="0" cellSpacing="0" role="presentation">
                          <tbody>
                            <tr>
                              <td style={styles.statsRow}>
                                {/* Total Paid */}
                                <div style={styles.statBox}>
                                  <span style={styles.statBoxIcon}>💰</span>
                                  <span style={styles.statBoxValue}>{totalPaid}</span>
                                  <span style={styles.statBoxLabel}>Total Paid</span>
                                </div>
                                
                                {/* Payments Made */}
                                <div style={styles.statBox}>
                                  <span style={styles.statBoxIcon}>✅</span>
                                  <span style={styles.statBoxValue}>{paidPayments}</span>
                                  <span style={styles.statBoxLabel}>Payments Made</span>
                                </div>
                                
                                {/* Snowball Effect */}
                                <div style={styles.statBoxHighlight}>
                                  <span style={styles.statBoxIcon}>❄️</span>
                                  <span style={styles.statBoxValueHighlight}>{snowballAmount}</span>
                                  <span style={styles.statBoxLabel}>Snowball Extra</span>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>

                        {/* Payment Status Card */}
                        <table style={styles.card} cellPadding="0" cellSpacing="0" role="presentation">
                          <tbody>
                            <tr>
                              <td style={styles.cardHeader}>
                                <div style={styles.cardHeaderLeft}>
                                  <div style={styles.cardIconWrapper}>
                                    <span style={styles.cardIcon}>📋</span>
                                  </div>
                                  <span style={styles.cardTitle}>Payment Summary</span>
                                </div>
                                <span style={missedPayments === 0 ? styles.cardBadgeSuccess : styles.cardBadgeWarning}>
                                  {missedPayments === 0 ? 'PERFECT' : `${missedPayments} MISSED`}
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td style={styles.cardBody}>
                                <table cellPadding="0" cellSpacing="0" role="presentation" style={{ width: "100%" }}>
                                  <tbody>
                                    <tr>
                                      <td style={styles.paymentRow}>
                                        <div style={styles.paymentItem}>
                                          <div style={styles.paymentIcon}>✓</div>
                                          <div style={styles.paymentDetails}>
                                            <span style={styles.paymentLabel}>Completed Payments</span>
                                            <span style={styles.paymentValue}>{paidPayments} on-time payments</span>
                                          </div>
                                        </div>
                                        
                                        <div style={styles.paymentItem}>
                                          <div style={missedPayments === 0 ? styles.paymentIconSuccess : styles.paymentIconWarning}>
                                            {missedPayments === 0 ? '★' : '!'}
                                          </div>
                                          <div style={styles.paymentDetails}>
                                            <span style={styles.paymentLabel}>Missed Payments</span>
                                            <span style={missedPayments === 0 ? styles.paymentValueSuccess : styles.paymentValueWarning}>
                                              {missedPayments === 0 ? 'None - Perfect streak!' : `${missedPayments} payment(s) missed`}
                                            </span>
                                          </div>
                                        </div>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </td>
                            </tr>
                          </tbody>
                        </table>

                        {/* Savings Card */}
                        <table style={styles.savingsCard} cellPadding="0" cellSpacing="0" role="presentation">
                          <tbody>
                            <tr>
                              <td style={styles.savingsContent}>
                                <div style={styles.savingsHeader}>
                                  <span style={styles.savingsEmoji}>🎉</span>
                                  <span style={styles.savingsTitle}>Interest Saved This Month</span>
                                </div>
                                <div style={styles.savingsAmount}>{interestSavedThisMonth}</div>
                                <div style={styles.savingsSubtext}>
                                  Total saved to date: <strong>{totalSavedToDate}</strong>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>

                        {/* Progress Bar */}
                        <table style={styles.progressCard} cellPadding="0" cellSpacing="0" role="presentation">
                          <tbody>
                            <tr>
                              <td style={styles.progressContent}>
                                <div style={styles.progressHeader}>
                                  <span style={styles.progressLabel}>Overall Progress</span>
                                  <span style={styles.progressPercent}>{progressPercent}%</span>
                                </div>
                                <div style={styles.progressBar}>
                                  <div style={{...styles.progressFill, width: `${progressPercent}%`}}></div>
                                </div>
                                <div style={styles.progressFooter}>
                                  {debtsRemaining} debts remaining
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>

                        {/* CTA Button */}
                        <table cellPadding="0" cellSpacing="0" role="presentation" style={{ width: "100%", marginTop: "32px" }}>
                          <tbody>
                            <tr>
                              <td align="center">
                                <a href="https://owino.app/dashboard" style={styles.ctaButton}>
                                  <span style={styles.ctaIcon}>→</span>
                                  View Full Report
                                </a>
                              </td>
                            </tr>
                          </tbody>
                        </table>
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
const primaryLight = "#4ade80";
const primaryBg = "#f0fdf4";
const foreground = "#1e293b";
const mutedForeground = "#64748b";
const border = "#e2e8f0";
const warningColor = "#f59e0b";
const warningBg = "#fffbeb";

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
    background: `linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)`,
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
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    padding: "6px 14px",
    borderRadius: "20px",
    fontSize: "11px",
    fontWeight: 600,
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
    color: "#e0e7ff",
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
  statsGrid: {
    width: "100%",
    marginBottom: "24px",
  },
  statsRow: {
    display: "flex",
    gap: "16px",
  },
  statBox: {
    flex: 1,
    textAlign: "center" as const,
    padding: "20px 16px",
    backgroundColor: "#f8fafc",
    borderRadius: "12px",
    border: `1px solid ${border}`,
  },
  statBoxHighlight: {
    flex: 1,
    textAlign: "center" as const,
    padding: "20px 16px",
    backgroundColor: primaryBg,
    borderRadius: "12px",
    border: `1px solid ${primaryColor}`,
  },
  statBoxIcon: {
    display: "block",
    fontSize: "24px",
    marginBottom: "8px",
  },
  statBoxValue: {
    display: "block",
    fontSize: "22px",
    fontWeight: 700,
    color: foreground,
    marginBottom: "4px",
  },
  statBoxValueHighlight: {
    display: "block",
    fontSize: "22px",
    fontWeight: 700,
    color: primaryDark,
    marginBottom: "4px",
  },
  statBoxLabel: {
    display: "block",
    fontSize: "12px",
    color: mutedForeground,
  },
  card: {
    width: "100%",
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    overflow: "hidden",
    border: `1px solid ${border}`,
    marginBottom: "20px",
  },
  cardHeader: {
    padding: "16px 20px",
    backgroundColor: "#f8fafc",
    borderBottom: `1px solid ${border}`,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardHeaderLeft: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  cardIconWrapper: {
    width: "32px",
    height: "32px",
    borderRadius: "8px",
    backgroundColor: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  cardIcon: {
    fontSize: "16px",
  },
  cardTitle: {
    fontSize: "14px",
    fontWeight: 600,
    color: foreground,
  },
  cardBadgeSuccess: {
    fontSize: "10px",
    fontWeight: 600,
    color: primaryDark,
    backgroundColor: primaryBg,
    padding: "4px 10px",
    borderRadius: "12px",
    letterSpacing: "0.5px",
  },
  cardBadgeWarning: {
    fontSize: "10px",
    fontWeight: 600,
    color: warningColor,
    backgroundColor: warningBg,
    padding: "4px 10px",
    borderRadius: "12px",
    letterSpacing: "0.5px",
  },
  cardBody: {
    padding: "20px",
  },
  paymentRow: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "16px",
  },
  paymentItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  paymentIcon: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    backgroundColor: primaryBg,
    color: primaryDark,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize: "14px",
  },
  paymentIconSuccess: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    backgroundColor: primaryBg,
    color: primaryDark,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize: "14px",
  },
  paymentIconWarning: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    backgroundColor: warningBg,
    color: warningColor,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize: "14px",
  },
  paymentDetails: {
    display: "flex",
    flexDirection: "column" as const,
  },
  paymentLabel: {
    fontSize: "12px",
    color: mutedForeground,
  },
  paymentValue: {
    fontSize: "14px",
    fontWeight: 600,
    color: foreground,
  },
  paymentValueSuccess: {
    fontSize: "14px",
    fontWeight: 600,
    color: primaryDark,
  },
  paymentValueWarning: {
    fontSize: "14px",
    fontWeight: 600,
    color: warningColor,
  },
  savingsCard: {
    width: "100%",
    background: `linear-gradient(135deg, ${primaryBg} 0%, #ecfdf5 100%)`,
    borderRadius: "12px",
    border: `1px solid ${primaryColor}`,
    marginBottom: "20px",
  },
  savingsContent: {
    padding: "24px",
    textAlign: "center" as const,
  },
  savingsHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    marginBottom: "8px",
  },
  savingsEmoji: {
    fontSize: "20px",
  },
  savingsTitle: {
    fontSize: "14px",
    fontWeight: 600,
    color: primaryDark,
  },
  savingsAmount: {
    fontSize: "36px",
    fontWeight: 700,
    color: primaryDark,
    marginBottom: "8px",
  },
  savingsSubtext: {
    fontSize: "13px",
    color: mutedForeground,
  },
  progressCard: {
    width: "100%",
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    border: `1px solid ${border}`,
  },
  progressContent: {
    padding: "20px",
  },
  progressHeader: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "12px",
  },
  progressLabel: {
    fontSize: "14px",
    fontWeight: 600,
    color: foreground,
  },
  progressPercent: {
    fontSize: "14px",
    fontWeight: 700,
    color: primaryDark,
  },
  progressBar: {
    height: "8px",
    backgroundColor: "#e2e8f0",
    borderRadius: "4px",
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    background: `linear-gradient(90deg, ${primaryColor}, ${primaryLight})`,
    borderRadius: "4px",
  },
  progressFooter: {
    marginTop: "12px",
    fontSize: "13px",
    color: mutedForeground,
    textAlign: "center" as const,
  },
  ctaButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "16px 32px",
    background: `linear-gradient(135deg, #6366f1, #8b5cf6)`,
    color: "#ffffff",
    fontSize: "15px",
    fontWeight: 600,
    textDecoration: "none",
    borderRadius: "10px",
    boxShadow: "0 8px 24px -4px rgba(99, 102, 241, 0.4)",
  },
  ctaIcon: {
    fontSize: "16px",
    fontWeight: 700,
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

export default MonthlySummaryEmail;
