import * as React from "react";

// Email Template - Can be used with React Email + Resend
// To use: render this component to HTML and send via Resend edge function

interface WelcomeEmailProps {
  userName?: string;
  planName?: string;
  totalDebt?: string;
  projectedPayoffDate?: string;
}

export const WelcomeEmail: React.FC<WelcomeEmailProps> = ({
  userName = "Sarah",
  planName = "My Debt Freedom Plan",
  totalDebt = "$47,500",
  projectedPayoffDate = "March 2027",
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
                        <table cellPadding="0" cellSpacing="0" role="presentation" style={{ width: "100%" }}>
                          <tbody>
                            <tr>
                              <td style={styles.logoContainer}>
                                {/* Logo - replace with your hosted logo URL */}
                                <img
                                  src="https://your-domain.com/owino-logo.png"
                                  alt="Owino"
                                  style={styles.logo}
                                />
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </td>
                    </tr>

                    {/* Hero Section with Gradient */}
                    <tr>
                      <td style={styles.hero}>
                        <table cellPadding="0" cellSpacing="0" role="presentation" style={{ width: "100%" }}>
                          <tbody>
                            <tr>
                              <td style={styles.heroContent}>
                                <h1 style={styles.heroTitle}>Your Debt-Free Journey Starts Now</h1>
                                <p style={styles.heroSubtitle}>
                                  Welcome to Owino, {userName}! We're thrilled to help you take control of your finances.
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
                        {/* Plan Summary Card */}
                        <table style={styles.card} cellPadding="0" cellSpacing="0" role="presentation">
                          <tbody>
                            <tr>
                              <td style={styles.cardHeader}>
                                <span style={styles.cardIcon}>📊</span>
                                <span style={styles.cardTitle}>Your Plan Summary</span>
                              </td>
                            </tr>
                            <tr>
                              <td style={styles.cardBody}>
                                <table cellPadding="0" cellSpacing="0" role="presentation" style={{ width: "100%" }}>
                                  <tbody>
                                    <tr>
                                      <td style={styles.statItem}>
                                        <span style={styles.statLabel}>Plan Name</span>
                                        <span style={styles.statValue}>{planName}</span>
                                      </td>
                                    </tr>
                                    <tr>
                                      <td style={styles.statItem}>
                                        <span style={styles.statLabel}>Total Debt</span>
                                        <span style={styles.statValue}>{totalDebt}</span>
                                      </td>
                                    </tr>
                                    <tr>
                                      <td style={styles.statItem}>
                                        <span style={styles.statLabel}>Projected Payoff</span>
                                        <span style={styles.statValueHighlight}>{projectedPayoffDate}</span>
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
                                  View Your Dashboard
                                </a>
                              </td>
                            </tr>
                          </tbody>
                        </table>

                        {/* Features Grid */}
                        <table cellPadding="0" cellSpacing="0" role="presentation" style={{ width: "100%", marginTop: "40px" }}>
                          <tbody>
                            <tr>
                              <td>
                                <h2 style={styles.sectionTitle}>What's Next?</h2>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <table cellPadding="0" cellSpacing="0" role="presentation" style={{ width: "100%" }}>
                                  <tbody>
                                    <tr>
                                      <td style={styles.featureItem}>
                                        <span style={styles.featureIcon}>✨</span>
                                        <div>
                                          <strong style={styles.featureTitle}>Optimize Your Strategy</strong>
                                          <p style={styles.featureText}>
                                            Compare avalanche vs snowball methods to find your fastest path to freedom.
                                          </p>
                                        </div>
                                      </td>
                                    </tr>
                                    <tr>
                                      <td style={styles.featureItem}>
                                        <span style={styles.featureIcon}>📈</span>
                                        <div>
                                          <strong style={styles.featureTitle}>Track Your Progress</strong>
                                          <p style={styles.featureText}>
                                            Watch your debt melt away with visual charts and milestone celebrations.
                                          </p>
                                        </div>
                                      </td>
                                    </tr>
                                    <tr>
                                      <td style={styles.featureItem}>
                                        <span style={styles.featureIcon}>💡</span>
                                        <div>
                                          <strong style={styles.featureTitle}>Stay Motivated</strong>
                                          <p style={styles.featureText}>
                                            Get personalized tips and reminders to keep you on track.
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

                    {/* Divider */}
                    <tr>
                      <td style={styles.divider}>
                        <div style={styles.dividerLine}></div>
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
                                  src="https://your-domain.com/owino-logo.png"
                                  alt="Owino"
                                  style={styles.footerLogo}
                                />
                              </td>
                            </tr>
                            <tr>
                              <td align="center" style={styles.footerText}>
                                Your trusted companion on the journey to financial freedom.
                              </td>
                            </tr>
                            <tr>
                              <td align="center" style={styles.socialLinks}>
                                <a href="#" style={styles.socialLink}>Twitter</a>
                                <span style={styles.socialDivider}>•</span>
                                <a href="#" style={styles.socialLink}>LinkedIn</a>
                                <span style={styles.socialDivider}>•</span>
                                <a href="#" style={styles.socialLink}>Help Center</a>
                              </td>
                            </tr>
                            <tr>
                              <td align="center" style={styles.copyright}>
                                © {new Date().getFullYear()} Owino. All rights reserved.
                              </td>
                            </tr>
                            <tr>
                              <td align="center" style={styles.unsubscribe}>
                                <a href="#" style={styles.unsubscribeLink}>Unsubscribe</a>
                                {" "}•{" "}
                                <a href="#" style={styles.unsubscribeLink}>Manage Preferences</a>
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

// Inline styles for email compatibility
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
    maxWidth: "600px",
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
  },
  header: {
    padding: "24px 32px",
    backgroundColor: "#ffffff",
    borderBottom: "1px solid #e2e8f0",
  },
  logoContainer: {
    textAlign: "center" as const,
  },
  logo: {
    height: "36px",
    width: "auto",
  },
  hero: {
    background: "linear-gradient(135deg, #0d9488 0%, #14b8a6 50%, #2dd4bf 100%)",
    padding: "48px 32px",
    textAlign: "center" as const,
  },
  heroContent: {
    textAlign: "center" as const,
  },
  heroTitle: {
    margin: "0 0 16px 0",
    fontSize: "28px",
    fontWeight: 700,
    color: "#ffffff",
    lineHeight: 1.3,
  },
  heroSubtitle: {
    margin: 0,
    fontSize: "16px",
    color: "rgba(255, 255, 255, 0.9)",
    lineHeight: 1.6,
  },
  content: {
    padding: "40px 32px",
  },
  card: {
    width: "100%",
    backgroundColor: "#f8fafc",
    borderRadius: "12px",
    overflow: "hidden",
    border: "1px solid #e2e8f0",
  },
  cardHeader: {
    padding: "16px 20px",
    backgroundColor: "#f1f5f9",
    borderBottom: "1px solid #e2e8f0",
  },
  cardIcon: {
    marginRight: "8px",
  },
  cardTitle: {
    fontSize: "14px",
    fontWeight: 600,
    color: "#334155",
    textTransform: "uppercase" as const,
    letterSpacing: "0.5px",
  },
  cardBody: {
    padding: "20px",
  },
  statItem: {
    display: "block",
    padding: "12px 0",
    borderBottom: "1px solid #e2e8f0",
  },
  statLabel: {
    display: "block",
    fontSize: "13px",
    color: "#64748b",
    marginBottom: "4px",
  },
  statValue: {
    display: "block",
    fontSize: "18px",
    fontWeight: 600,
    color: "#1e293b",
  },
  statValueHighlight: {
    display: "block",
    fontSize: "18px",
    fontWeight: 700,
    color: "#0d9488",
  },
  ctaButton: {
    display: "inline-block",
    padding: "16px 32px",
    backgroundColor: "#0d9488",
    color: "#ffffff",
    fontSize: "16px",
    fontWeight: 600,
    textDecoration: "none",
    borderRadius: "8px",
    boxShadow: "0 4px 14px 0 rgba(13, 148, 136, 0.4)",
  },
  sectionTitle: {
    margin: "0 0 24px 0",
    fontSize: "20px",
    fontWeight: 600,
    color: "#1e293b",
  },
  featureItem: {
    display: "block",
    padding: "16px 0",
    borderBottom: "1px solid #f1f5f9",
  },
  featureIcon: {
    display: "inline-block",
    width: "32px",
    height: "32px",
    marginRight: "12px",
    fontSize: "20px",
    verticalAlign: "top",
  },
  featureTitle: {
    display: "block",
    fontSize: "15px",
    color: "#1e293b",
    marginBottom: "4px",
  },
  featureText: {
    margin: 0,
    fontSize: "14px",
    color: "#64748b",
    lineHeight: 1.5,
  },
  divider: {
    padding: "0 32px",
  },
  dividerLine: {
    height: "1px",
    backgroundColor: "#e2e8f0",
  },
  footer: {
    padding: "32px",
    backgroundColor: "#1e293b",
  },
  footerLogo: {
    height: "28px",
    width: "auto",
    marginBottom: "16px",
    filter: "brightness(0) invert(1)",
  },
  footerText: {
    fontSize: "14px",
    color: "#94a3b8",
    marginBottom: "20px",
    lineHeight: 1.5,
  },
  socialLinks: {
    marginBottom: "20px",
  },
  socialLink: {
    color: "#94a3b8",
    fontSize: "13px",
    textDecoration: "none",
  },
  socialDivider: {
    color: "#475569",
    margin: "0 8px",
  },
  copyright: {
    fontSize: "12px",
    color: "#64748b",
    marginBottom: "12px",
  },
  unsubscribe: {
    fontSize: "12px",
  },
  unsubscribeLink: {
    color: "#64748b",
    textDecoration: "underline",
  },
};

export default WelcomeEmail;
