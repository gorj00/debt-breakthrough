import * as React from "react";
import owinoLogo from "@/assets/owino-logo.png";

interface AutoPaymentEmailProps {
  userName?: string;
  debtName?: string;
  paymentAmount?: string;
  paymentDate?: string;
  remainingBalance?: string;
  nextPaymentDate?: string;
  totalPaidThisYear?: string;
  monthsToPayoff?: number;
}

export const AutoPaymentEmail: React.FC<AutoPaymentEmailProps> = ({
  userName = "Sarah",
  debtName = "Chase Credit Card",
  paymentAmount = "$485",
  paymentDate = "January 15, 2026",
  remainingBalance = "$4,215",
  nextPaymentDate = "February 15, 2026",
  totalPaidThisYear = "$1,940",
  monthsToPayoff = 9,
}) => {
  return (
    <html>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Payment Confirmed - Owino</title>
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
                                {/* Success Checkmark */}
                                <div style={styles.successBadge}>
                                  <span style={styles.successIcon}>✓</span>
                                </div>
                                
                                <div style={styles.heroTagline}>
                                  <span style={styles.heroTaglineIcon}>🎉</span>
                                  <span>PAYMENT CONFIRMED</span>
                                </div>
                                <h1 style={styles.heroTitle}>
                                  Auto-Payment
                                  <span style={styles.heroTitleAccent}> Successful!</span>
                                </h1>
                                <p style={styles.heroSubtitle}>
                                  Great news, {userName}! Your automatic payment has been processed.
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
                        {/* Payment Receipt Card */}
                        <table style={styles.receiptCard} cellPadding="0" cellSpacing="0" role="presentation">
                          <tbody>
                            <tr>
                              <td style={styles.receiptHeader}>
                                <span style={styles.receiptTitle}>Payment Receipt</span>
                                <span style={styles.receiptBadge}>AUTO-PAY</span>
                              </td>
                            </tr>
                            <tr>
                              <td style={styles.receiptBody}>
                                <div style={styles.receiptDebt}>
                                  <span style={styles.receiptEmoji}>💳</span>
                                  <span style={styles.receiptDebtName}>{debtName}</span>
                                </div>
                                
                                <div style={styles.receiptAmount}>
                                  <span style={styles.receiptAmountValue}>{paymentAmount}</span>
                                  <span style={styles.receiptAmountLabel}>Payment Amount</span>
                                </div>
                                
                                <div style={styles.receiptDivider}></div>
                                
                                <div style={styles.receiptDetails}>
                                  <div style={styles.receiptRow}>
                                    <span style={styles.receiptRowLabel}>Payment Date</span>
                                    <span style={styles.receiptRowValue}>{paymentDate}</span>
                                  </div>
                                  <div style={styles.receiptRow}>
                                    <span style={styles.receiptRowLabel}>Remaining Balance</span>
                                    <span style={styles.receiptRowValueHighlight}>{remainingBalance}</span>
                                  </div>
                                  <div style={styles.receiptRow}>
                                    <span style={styles.receiptRowLabel}>Next Payment</span>
                                    <span style={styles.receiptRowValue}>{nextPaymentDate}</span>
                                  </div>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>

                        {/* Progress Stats */}
                        <table style={styles.statsCard} cellPadding="0" cellSpacing="0" role="presentation">
                          <tbody>
                            <tr>
                              <td style={styles.statsRow}>
                                <div style={styles.statItem}>
                                  <span style={styles.statIcon}>📈</span>
                                  <span style={styles.statValue}>{totalPaidThisYear}</span>
                                  <span style={styles.statLabel}>Paid This Year</span>
                                </div>
                                
                                <div style={styles.statDivider}></div>
                                
                                <div style={styles.statItem}>
                                  <span style={styles.statIcon}>🎯</span>
                                  <span style={styles.statValue}>{monthsToPayoff} mo</span>
                                  <span style={styles.statLabel}>To Payoff</span>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>

                        {/* Encouragement Box */}
                        <table style={styles.encourageBox} cellPadding="0" cellSpacing="0" role="presentation">
                          <tbody>
                            <tr>
                              <td style={styles.encourageContent}>
                                <span style={styles.encourageEmoji}>🚀</span>
                                <div style={styles.encourageText}>
                                  <strong>You're doing amazing!</strong>
                                  <p style={styles.encourageSubtext}>
                                    Auto-pay keeps you on track without lifting a finger. Your future self will thank you!
                                  </p>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>

                        {/* CTA Button */}
                        <table cellPadding="0" cellSpacing="0" role="presentation" style={{ width: "100%", marginTop: "28px" }}>
                          <tbody>
                            <tr>
                              <td align="center">
                                <a href="https://owino.app/dashboard" style={styles.ctaButton}>
                                  <span style={styles.ctaIcon}>→</span>
                                  View Payment History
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
                                <a href="#" style={styles.legalLink}>Manage Auto-Pay</a>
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
    background: `linear-gradient(135deg, ${primaryDark} 0%, ${primaryColor} 50%, ${primaryLight} 100%)`,
    padding: "48px 32px",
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
  successBadge: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "64px",
    height: "64px",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: "50%",
    marginBottom: "20px",
    border: "3px solid rgba(255, 255, 255, 0.5)",
  },
  successIcon: {
    fontSize: "32px",
    color: "#ffffff",
    fontWeight: 700,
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
    color: "#f0fdf4",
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
  receiptCard: {
    width: "100%",
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    border: `2px solid ${primaryColor}`,
    overflow: "hidden",
  },
  receiptHeader: {
    padding: "16px 24px",
    backgroundColor: primaryBg,
    borderBottom: `1px solid ${border}`,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  receiptTitle: {
    fontSize: "14px",
    fontWeight: 600,
    color: foreground,
  },
  receiptBadge: {
    fontSize: "10px",
    fontWeight: 700,
    color: "#ffffff",
    backgroundColor: primaryDark,
    padding: "4px 10px",
    borderRadius: "12px",
    letterSpacing: "0.5px",
  },
  receiptBody: {
    padding: "24px",
  },
  receiptDebt: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "20px",
  },
  receiptEmoji: {
    fontSize: "24px",
  },
  receiptDebtName: {
    fontSize: "18px",
    fontWeight: 600,
    color: foreground,
  },
  receiptAmount: {
    textAlign: "center" as const,
    padding: "24px",
    backgroundColor: primaryBg,
    borderRadius: "12px",
    marginBottom: "20px",
  },
  receiptAmountValue: {
    display: "block",
    fontSize: "42px",
    fontWeight: 800,
    color: primaryDark,
    marginBottom: "4px",
  },
  receiptAmountLabel: {
    fontSize: "13px",
    color: mutedForeground,
    textTransform: "uppercase" as const,
    letterSpacing: "0.5px",
  },
  receiptDivider: {
    height: "1px",
    backgroundColor: border,
    margin: "0 0 20px 0",
  },
  receiptDetails: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "12px",
  },
  receiptRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  receiptRowLabel: {
    fontSize: "14px",
    color: mutedForeground,
  },
  receiptRowValue: {
    fontSize: "14px",
    fontWeight: 600,
    color: foreground,
  },
  receiptRowValueHighlight: {
    fontSize: "14px",
    fontWeight: 700,
    color: primaryDark,
  },
  statsCard: {
    width: "100%",
    marginTop: "20px",
    backgroundColor: "#f8fafc",
    borderRadius: "12px",
    border: `1px solid ${border}`,
  },
  statsRow: {
    display: "flex",
    padding: "20px",
  },
  statItem: {
    flex: 1,
    textAlign: "center" as const,
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
    gap: "6px",
  },
  statIcon: {
    fontSize: "24px",
  },
  statValue: {
    fontSize: "22px",
    fontWeight: 700,
    color: foreground,
  },
  statLabel: {
    fontSize: "12px",
    color: mutedForeground,
  },
  statDivider: {
    width: "1px",
    backgroundColor: border,
    margin: "0 16px",
  },
  encourageBox: {
    width: "100%",
    marginTop: "20px",
    background: `linear-gradient(135deg, ${primaryBg} 0%, #ecfdf5 100%)`,
    borderRadius: "12px",
    border: `1px solid ${primaryColor}`,
  },
  encourageContent: {
    padding: "20px",
    display: "flex",
    alignItems: "flex-start",
    gap: "16px",
  },
  encourageEmoji: {
    fontSize: "32px",
    lineHeight: 1,
  },
  encourageText: {
    flex: 1,
  },
  encourageSubtext: {
    margin: "6px 0 0 0",
    fontSize: "14px",
    color: mutedForeground,
    lineHeight: 1.5,
  },
  ctaButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "16px 32px",
    background: `linear-gradient(135deg, ${primaryDark}, ${primaryColor})`,
    color: "#ffffff",
    fontSize: "15px",
    fontWeight: 600,
    textDecoration: "none",
    borderRadius: "10px",
    boxShadow: `0 8px 24px -4px rgba(34, 197, 94, 0.4)`,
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

export default AutoPaymentEmail;
