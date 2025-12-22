import * as React from "react";
import owinoLogo from "@/assets/owino-logo.png";

// Email Template - Can be used with React Email + Resend
// Colors from design system: primary: hsl(145 63% 49%) = #22c55e area

interface WelcomeEmailProps {
  userName?: string;
  planName?: string;
  totalDebt?: string;
  projectedPayoffDate?: string;
  interestSaved?: string;
}

export const WelcomeEmail: React.FC<WelcomeEmailProps> = ({
  userName = "Sarah",
  planName = "My Debt Freedom Plan",
  totalDebt = "$47,500",
  projectedPayoffDate = "March 2027",
  interestSaved = "$8,420",
}) => {
  return (
    <html>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Welcome to Owino</title>
      </head>
      <body style={styles.body}>
        <table style={styles.wrapper} cellPadding="0" cellSpacing="0" role="presentation">
          <tbody>
            <tr>
              <td align="center">
                {/* Main Container */}
                <table style={styles.container} cellPadding="0" cellSpacing="0" role="presentation">
                  <tbody>
                    {/* Header */}
                    <tr>
                      <td style={styles.header}>
                        <img
                          src={owinoLogo}
                          alt="Owino"
                          style={styles.logo}
                        />
                      </td>
                    </tr>

                    {/* Hero Section - Sophisticated Design */}
                    <tr>
                      <td style={styles.heroWrapper}>
                        {/* Decorative Background Pattern */}
                        <div style={styles.heroPattern}>
                          {/* Geometric shapes */}
                          <div style={styles.heroCircle1}></div>
                          <div style={styles.heroCircle2}></div>
                          <div style={styles.heroCircle3}></div>
                          <div style={styles.heroDiagonal}></div>
                        </div>
                        
                        {/* Hero Content */}
                        <table cellPadding="0" cellSpacing="0" role="presentation" style={styles.heroTable}>
                          <tbody>
                            <tr>
                              <td style={styles.heroLeft}>
                                <div style={styles.heroTagline}>
                                  <span style={styles.heroTaglineIcon}>✦</span>
                                  <span>YOUR JOURNEY BEGINS</span>
                                </div>
                                <h1 style={styles.heroTitle}>
                                  Take Control of Your
                                  <span style={styles.heroTitleAccent}> Financial Future</span>
                                </h1>
                                <p style={styles.heroSubtitle}>
                                  Welcome aboard, {userName}. Your personalized debt payoff strategy is ready.
                                </p>
                              </td>
                              <td style={styles.heroRight}>
                                {/* Stats Preview Card */}
                                <div style={styles.heroCard}>
                                  <div style={styles.heroCardHeader}>
                                    <span style={styles.heroCardDot}></span>
                                    <span style={styles.heroCardDot}></span>
                                    <span style={styles.heroCardDot}></span>
                                  </div>
                                  <div style={styles.heroCardStat}>
                                    <span style={styles.heroCardLabel}>Projected Savings</span>
                                    <span style={styles.heroCardValue}>{interestSaved}</span>
                                  </div>
                                  <div style={styles.heroCardProgress}>
                                    <div style={styles.heroCardProgressBar}></div>
                                  </div>
                                  <span style={styles.heroCardCaption}>in interest avoided</span>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </td>
                    </tr>

                    {/* Main Content */}
                    <tr>
                      <td style={styles.content}>
                        {/* Plan Summary Card */}
                        <table style={styles.card} cellPadding="0" cellSpacing="0" role="presentation">
                          <tbody>
                            <tr>
                              <td style={styles.cardHeader}>
                                <div style={styles.cardHeaderLeft}>
                                  <div style={styles.cardIconWrapper}>
                                    <span style={styles.cardIcon}>📊</span>
                                  </div>
                                  <span style={styles.cardTitle}>Your Plan Summary</span>
                                </div>
                                <span style={styles.cardBadge}>ACTIVE</span>
                              </td>
                            </tr>
                            <tr>
                              <td style={styles.cardBody}>
                                <table cellPadding="0" cellSpacing="0" role="presentation" style={{ width: "100%" }}>
                                  <tbody>
                                    <tr>
                                      <td style={styles.statRow}>
                                        <div style={styles.statItem}>
                                          <span style={styles.statLabel}>Plan Name</span>
                                          <span style={styles.statValue}>{planName}</span>
                                        </div>
                                        <div style={styles.statDivider}></div>
                                        <div style={styles.statItem}>
                                          <span style={styles.statLabel}>Total Debt</span>
                                          <span style={styles.statValue}>{totalDebt}</span>
                                        </div>
                                        <div style={styles.statDivider}></div>
                                        <div style={styles.statItem}>
                                          <span style={styles.statLabel}>Debt-Free By</span>
                                          <span style={styles.statValueHighlight}>{projectedPayoffDate}</span>
                                        </div>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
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
                                  View Your Dashboard
                                </a>
                              </td>
                            </tr>
                          </tbody>
                        </table>

                        {/* Features Section */}
                        <table cellPadding="0" cellSpacing="0" role="presentation" style={{ width: "100%", marginTop: "48px" }}>
                          <tbody>
                            <tr>
                              <td>
                                <h2 style={styles.sectionTitle}>
                                  <span style={styles.sectionTitleLine}></span>
                                  Next Steps
                                  <span style={styles.sectionTitleLine}></span>
                                </h2>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <table cellPadding="0" cellSpacing="0" role="presentation" style={{ width: "100%" }}>
                                  <tbody>
                                    <tr>
                                      <td style={styles.featureGrid}>
                                        {/* Feature 1 */}
                                        <div style={styles.featureCard}>
                                          <div style={styles.featureIconBg}>
                                            <span style={styles.featureEmoji}>⚡</span>
                                          </div>
                                          <strong style={styles.featureTitle}>Optimize Strategy</strong>
                                          <p style={styles.featureText}>
                                            Compare methods to maximize savings
                                          </p>
                                        </div>
                                        
                                        {/* Feature 2 */}
                                        <div style={styles.featureCard}>
                                          <div style={styles.featureIconBg}>
                                            <span style={styles.featureEmoji}>📈</span>
                                          </div>
                                          <strong style={styles.featureTitle}>Track Progress</strong>
                                          <p style={styles.featureText}>
                                            Visual charts & milestone rewards
                                          </p>
                                        </div>
                                        
                                        {/* Feature 3 */}
                                        <div style={styles.featureCard}>
                                          <div style={styles.featureIconBg}>
                                            <span style={styles.featureEmoji}>🎯</span>
                                          </div>
                                          <strong style={styles.featureTitle}>Stay On Track</strong>
                                          <p style={styles.featureText}>
                                            Smart reminders & insights
                                          </p>
                                        </div>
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

                    {/* Footer */}
                    <tr>
                      <td style={styles.footer}>
                        <table cellPadding="0" cellSpacing="0" role="presentation" style={{ width: "100%" }}>
                          <tbody>
                            <tr>
                              <td align="center">
                                <img
                                  src={owinoLogo}
                                  alt="Owino"
                                  style={styles.footerLogo}
                                />
                              </td>
                            </tr>
                            <tr>
                              <td align="center" style={styles.footerTagline}>
                                Your path to financial freedom
                              </td>
                            </tr>
                            <tr>
                              <td align="center" style={styles.socialLinks}>
                                <a href="#" style={styles.socialButton}>Twitter</a>
                                <a href="#" style={styles.socialButton}>LinkedIn</a>
                                <a href="#" style={styles.socialButton}>Help</a>
                              </td>
                            </tr>
                            <tr>
                              <td align="center" style={styles.footerDivider}>
                                <div style={styles.footerDividerLine}></div>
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
                                <span style={styles.legalDivider}>•</span>
                                <a href="#" style={styles.legalLink}>Preferences</a>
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

// Design system colors - hsl(145 63% 49%) converted to hex
const primaryColor = "#22c55e"; // Primary green
const primaryDark = "#16a34a"; // Darker green
const primaryLight = "#4ade80"; // Lighter green
const primaryBg = "#f0fdf4"; // Very light green background
const foreground = "#1e293b"; // Dark text
const mutedForeground = "#64748b"; // Muted text
const border = "#e2e8f0"; // Border color

const styles: Record<string, React.CSSProperties> = {
  body: {
    margin: 0,
    padding: 0,
    backgroundColor: "#f8fafc",
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    WebkitFontSmoothing: "antialiased",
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
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
  },
  
  // Header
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
  
  // Hero Section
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
  heroCircle3: {
    position: "absolute" as const,
    top: "40%",
    left: "30%",
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    border: "8px solid white",
  },
  heroDiagonal: {
    position: "absolute" as const,
    top: "-100px",
    right: "20%",
    width: "300px",
    height: "400px",
    background: "white",
    transform: "rotate(25deg)",
    opacity: 0.1,
  },
  heroTable: {
    width: "100%",
    position: "relative" as const,
    zIndex: 1,
  },
  heroLeft: {
    verticalAlign: "middle",
    paddingRight: "24px",
    width: "60%",
  },
  heroRight: {
    verticalAlign: "middle",
    width: "40%",
  },
  heroTagline: {
    display: "inline-block",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "11px",
    fontWeight: 600,
    color: "white",
    letterSpacing: "1px",
    marginBottom: "16px",
  },
  heroTaglineIcon: {
    marginRight: "6px",
  },
  heroTitle: {
    margin: "0 0 16px 0",
    fontSize: "26px",
    fontWeight: 700,
    color: "#ffffff",
    lineHeight: 1.2,
  },
  heroTitleAccent: {
    display: "block",
    color: primaryBg,
  },
  heroSubtitle: {
    margin: 0,
    fontSize: "15px",
    color: "rgba(255, 255, 255, 0.9)",
    lineHeight: 1.5,
  },
  heroCard: {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.2)",
  },
  heroCardHeader: {
    display: "flex",
    gap: "4px",
    marginBottom: "16px",
  },
  heroCardDot: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    backgroundColor: primaryColor,
    display: "inline-block",
    marginRight: "4px",
    opacity: 0.6,
  },
  heroCardStat: {
    textAlign: "center" as const,
    marginBottom: "12px",
  },
  heroCardLabel: {
    display: "block",
    fontSize: "11px",
    color: mutedForeground,
    textTransform: "uppercase" as const,
    letterSpacing: "0.5px",
    marginBottom: "4px",
  },
  heroCardValue: {
    display: "block",
    fontSize: "28px",
    fontWeight: 700,
    color: primaryDark,
  },
  heroCardProgress: {
    height: "6px",
    backgroundColor: "#e2e8f0",
    borderRadius: "3px",
    overflow: "hidden",
    marginBottom: "8px",
  },
  heroCardProgressBar: {
    height: "100%",
    width: "75%",
    background: `linear-gradient(90deg, ${primaryColor}, ${primaryLight})`,
    borderRadius: "3px",
  },
  heroCardCaption: {
    display: "block",
    textAlign: "center" as const,
    fontSize: "12px",
    color: mutedForeground,
  },

  // Content
  content: {
    padding: "40px 32px",
  },
  
  // Card
  card: {
    width: "100%",
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    overflow: "hidden",
    border: `1px solid ${border}`,
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
  },
  cardHeader: {
    padding: "16px 20px",
    backgroundColor: primaryBg,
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
    boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)",
  },
  cardIcon: {
    fontSize: "16px",
  },
  cardTitle: {
    fontSize: "14px",
    fontWeight: 600,
    color: foreground,
  },
  cardBadge: {
    fontSize: "10px",
    fontWeight: 600,
    color: primaryDark,
    backgroundColor: "white",
    padding: "4px 10px",
    borderRadius: "12px",
    letterSpacing: "0.5px",
  },
  cardBody: {
    padding: "24px 20px",
  },
  statRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "16px",
  },
  statItem: {
    flex: 1,
    textAlign: "center" as const,
  },
  statDivider: {
    width: "1px",
    height: "40px",
    backgroundColor: border,
  },
  statLabel: {
    display: "block",
    fontSize: "12px",
    color: mutedForeground,
    marginBottom: "6px",
    textTransform: "uppercase" as const,
    letterSpacing: "0.3px",
  },
  statValue: {
    display: "block",
    fontSize: "16px",
    fontWeight: 600,
    color: foreground,
  },
  statValueHighlight: {
    display: "block",
    fontSize: "16px",
    fontWeight: 700,
    color: primaryColor,
  },

  // CTA Button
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
    boxShadow: `0 8px 24px -4px ${primaryColor}66`,
  },
  ctaIcon: {
    fontSize: "16px",
    fontWeight: 700,
  },

  // Section Title
  sectionTitle: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "16px",
    margin: "0 0 28px 0",
    fontSize: "13px",
    fontWeight: 600,
    color: mutedForeground,
    textTransform: "uppercase" as const,
    letterSpacing: "1px",
  },
  sectionTitleLine: {
    flex: 1,
    height: "1px",
    backgroundColor: border,
    maxWidth: "60px",
  },

  // Features
  featureGrid: {
    display: "flex",
    gap: "16px",
  },
  featureCard: {
    flex: 1,
    textAlign: "center" as const,
    padding: "20px 16px",
    backgroundColor: "#f8fafc",
    borderRadius: "12px",
    border: `1px solid ${border}`,
  },
  featureIconBg: {
    width: "48px",
    height: "48px",
    borderRadius: "12px",
    backgroundColor: primaryBg,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 12px",
  },
  featureEmoji: {
    fontSize: "20px",
  },
  featureTitle: {
    display: "block",
    fontSize: "14px",
    color: foreground,
    marginBottom: "6px",
  },
  featureText: {
    margin: 0,
    fontSize: "12px",
    color: mutedForeground,
    lineHeight: 1.4,
  },

  // Footer
  footer: {
    padding: "40px 32px",
    backgroundColor: foreground,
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
    marginBottom: "24px",
  },
  socialLinks: {
    marginBottom: "24px",
  },
  socialButton: {
    display: "inline-block",
    fontSize: "12px",
    color: "rgba(255, 255, 255, 0.8)",
    textDecoration: "none",
    padding: "8px 16px",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: "6px",
    margin: "0 4px",
  },
  footerDivider: {
    padding: "0 60px",
    marginBottom: "20px",
  },
  footerDividerLine: {
    height: "1px",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
  copyright: {
    fontSize: "12px",
    color: "rgba(255, 255, 255, 0.5)",
    marginBottom: "12px",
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

export default WelcomeEmail;
