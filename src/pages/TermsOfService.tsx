import Header from "@/components/Landing/Header";
import Footer from "@/components/Landing/Footer";
import { FileText, Scale, Shield, CreditCard, Users, AlertCircle, User, Briefcase, Lock, DollarSign, CheckCircle, Copyright, Database, Trophy, XCircle, Gavel, Edit } from "lucide-react";

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <FileText className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Legal Document</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Terms of Service
            </h1>
            <p className="text-muted-foreground text-lg">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>

          {/* Content */}
          <div className="prose prose-slate dark:prose-invert max-w-none">
            <div className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-sm space-y-8">
              
              {/* Introduction */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                  <Scale className="h-6 w-6 text-primary" />
                  1. Introduction and Acceptance
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  Welcome to Owino ("we," "our," or "us"). These Terms of Service ("Terms") govern your access to and use of the Owino debt payoff planning application and related services (collectively, the "Service"). By accessing or using the Service, you agree to be bound by these Terms.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  <strong>Company Information:</strong>
                </p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2 ml-4">
                  <li>Company Name: [YOUR COMPANY NAME]</li>
                  <li>Registered Address: [YOUR REGISTERED ADDRESS, CZECHIA]</li>
                  <li>Contact Email: [YOUR CONTACT EMAIL]</li>
                </ul>
                <p className="text-sm text-muted-foreground leading-relaxed mt-4">
                  If you do not agree to these Terms, you must not access or use the Service.
                </p>
              </section>

              {/* Age Requirement */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                  <User className="h-6 w-6 text-primary" />
                  2. Age Requirement
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  You must be at least 18 years old (or the age of majority in your jurisdiction) to use the Service. By using the Service, you represent and warrant that you meet this age requirement.
                </p>
              </section>

              {/* Service Description */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                  <Briefcase className="h-6 w-6 text-primary" />
                  3. Service Description
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  Owino provides a web-based debt payoff planning application that helps users create, manage, and track debt repayment plans using various debt payoff strategies. The Service includes features designed to assist with debt planning and efficient debt payoff.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Certain advanced features and strategies may be available only to Pro tier subscribers.
                </p>
              </section>

              {/* Account Terms */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                  <Lock className="h-6 w-6 text-primary" />
                  4. Account Registration and Security
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  To use the Service, you must create an account by providing accurate, current, and complete information. You are responsible for:
                </p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2 ml-4">
                  <li>Maintaining the confidentiality of your account credentials</li>
                  <li>All activities that occur under your account</li>
                  <li>Notifying us immediately of any unauthorized access or security breach</li>
                  <li>Ensuring the accuracy of all information you provide</li>
                </ul>
              </section>

              {/* Subscription Terms */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                  <CreditCard className="h-6 w-6 text-primary" />
                  5. Subscription Plans and Billing
                </h2>
                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">5.1 Subscription Tiers</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  We offer the following subscription tiers:
                </p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2 ml-4">
                  <li><strong>Free:</strong> Basic features with limited plan and debt capacity</li>
                  <li><strong>Plus:</strong> Enhanced features with monthly or yearly billing</li>
                  <li><strong>Pro:</strong> Full feature access including AI Dynamic Strategy, with monthly or yearly billing</li>
                </ul>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">5.2 Auto-Renewal</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Subscriptions automatically renew at the end of each billing period unless you cancel before the renewal date. By subscribing, you authorize us to charge your payment method automatically for each renewal period.
                </p>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">5.3 Cancellation</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  You may cancel your subscription at any time. Cancellation takes effect at the end of your current billing period. You will continue to have access to paid features until the end of the period for which you have already paid.
                </p>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">5.4 Plan Changes</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  You may upgrade or downgrade your subscription at any time. Upgrades take effect immediately, while downgrades take effect at the end of your current billing period. Downgrades may result in loss of access to certain features.
                </p>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">5.5 Payment Processing</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Payments are processed through Stripe and its associated services. By providing payment information, you agree to Stripe's terms of service and privacy policy. We do not store your complete payment card information on our servers.
                </p>
              </section>

              {/* Refund Policy */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                  <DollarSign className="h-6 w-6 text-primary" />
                  6. Refund Policy
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Refunds are generally not available for subscription fees. However, we may provide a refund if you can demonstrate severely faulty behavior of the application that significantly impairs core functionality. Refund requests must be submitted within 3 days of using the service and must include detailed documentation of the fault. All refund decisions are at our sole discretion.
                </p>
              </section>

              {/* Money-Back Guarantee */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-primary" />
                  7. Money-Back Guarantee
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  We are confident in the value our Service provides. If you use Owino consistently to track and pay off your debts, and you can demonstrate that your total interest savings were less than the total cost of your subscription during the period you used the Service, we will reimburse you the full cost of your plan usage.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  To qualify for reimbursement under this guarantee:
                </p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2 ml-4">
                  <li>You must have actively and consistently used Owino to track your debt payoff plan</li>
                  <li>You must provide proof of consistent usage and debt payments made according to your plan</li>
                  <li>You must demonstrate through documentation that your total interest savings were less than your total subscription costs during the tracking period</li>
                  <li>Reimbursement applies to the specific plan tier you used during the tracking period</li>
                  <li>Proof of debts being paid off must be under the same name as the user of the subscription account</li>
                </ul>
                <p className="text-sm text-muted-foreground leading-relaxed mt-4">
                  This guarantee does not apply to financial advisors or other users who create plans for other people. This guarantee is only available to individuals using Owino to manage their own personal debts.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mt-4">
                  This guarantee is separate from our standard refund policy and is designed to demonstrate our confidence that Owino will save you significantly more in interest than the cost of your subscription. Reimbursement under this guarantee is limited to the total amount you actually paid for your subscription during the tracking period and will not exceed that amount. All reimbursement decisions are subject to verification and our sole discretion.
                </p>
              </section>

              {/* Liability and Disclaimers */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                  <AlertCircle className="h-6 w-6 text-primary" />
                  8. Disclaimers and Limitation of Liability
                </h2>
                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">8.1 Not Financial Advice</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The Service provides planning tools and calculations for informational purposes only. Owino is not a financial advisor, credit counselor, or financial institution. The Service does not constitute financial, investment, legal, or tax advice. You should consult with qualified professionals before making financial decisions.
                </p>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">8.2 Accuracy Disclaimer</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  While we strive for accuracy, we do not guarantee that calculations, projections, or recommendations are error-free. Interest rates, payment amounts, and payoff timelines are estimates based on the information you provide. Actual results may vary due to factors beyond our control, including changes in interest rates, payment processing delays, and creditor policies.
                </p>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">8.3 Limitation of Liability</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  TO THE MAXIMUM EXTENT PERMITTED BY LAW, OWINO SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, DATA, OR USE, ARISING OUT OF OR RELATING TO YOUR USE OF THE SERVICE, REGARDLESS OF THE THEORY OF LIABILITY.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mt-4">
                  Our total liability for any claims arising from or related to the Service shall not exceed the total amount you have paid to us for the Service, or $100 USD, whichever is less.
                </p>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">8.4 Results Disclaimer</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  While the Service is designed to help you manage and pay off debt, individual results may vary. Your financial outcomes depend on various factors including your payment consistency, interest rates, creditor policies, and other circumstances beyond our control. We provide planning tools and strategies, but cannot guarantee specific financial results.
                </p>
              </section>

              {/* Intellectual Property */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                  <Copyright className="h-6 w-6 text-primary" />
                  9. Intellectual Property Rights
                </h2>
                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">9.1 Service Ownership</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The Service, including all software, algorithms, designs, text, graphics, logos, and other content, is owned by Owino and protected by copyright, trademark, and other intellectual property laws.
                </p>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">9.2 User Data Ownership and License</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  You retain ownership of your data, including debt information, payment plans, and other content you create or upload to the Service. However, by using the Service, you grant Owino a perpetual, worldwide, royalty-free, non-exclusive, transferable, and sublicensable license to use, reproduce, modify, adapt, publish, aggregate, anonymize, analyze, and commercialize your data for any purpose.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mt-4">
                  <strong>Important:</strong> When we use your data for commercial purposes, research, analytics, or sharing with third parties, we will anonymize and aggregate it to ensure your personal information and individual debt details cannot be identified. This means any data used for these purposes will be stripped of personally identifiable information and combined with data from other users to create statistical insights.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mt-4">
                  Your data may be used for purposes including but not limited to:
                </p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2 ml-4">
                  <li>Improving and developing the Service</li>
                  <li>Creating aggregated and anonymized analytics and insights</li>
                  <li>Conducting research and analysis (using anonymized data only)</li>
                  <li>Marketing and promotional purposes (using anonymized, aggregated data only)</li>
                  <li>Sharing with third parties (as described in Section 10, using anonymized data only)</li>
                </ul>
                <p className="text-sm text-muted-foreground leading-relaxed mt-4">
                  This license survives termination of your account and these Terms.
                </p>
              </section>

              {/* Data Retention and Third-Party Sales */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                  <Database className="h-6 w-6 text-primary" />
                  10. Data Retention and Third-Party Data Sharing
                </h2>
                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">10.1 Data Retention</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We retain your data for as long as necessary to provide the Service and for legitimate business purposes, including compliance with legal obligations, dispute resolution, and enforcement of our agreements. We may retain data indefinitely for analytical, research, and commercial purposes, even after account deletion.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mt-4">
                  However, if you explicitly request deletion of your data along with account termination, we will delete your personal data and identifiable information from our systems, subject to any legal obligations that require us to retain certain information. Note that anonymized and aggregated data that cannot be associated with you may still be retained for analytical and commercial purposes.
                </p>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">10.2 Third-Party Data Sharing</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  By using the Service, you consent to our sharing, selling, or otherwise transferring your data to third parties for commercial purposes. <strong>When we share data with third parties, we will anonymize and aggregate it</strong> so that your personal information, individual debt details, and identifiable information cannot be associated with you.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  Third parties may include:
                </p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2 ml-4">
                  <li>Marketing and advertising partners (anonymized data only)</li>
                  <li>Data analytics companies (anonymized data only)</li>
                  <li>Financial service providers (anonymized data only)</li>
                  <li>Research organizations (anonymized data only)</li>
                  <li>Other commercial entities (anonymized data only)</li>
                </ul>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">10.3 EU Users - Additional Rights</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  If you are located in the European Union or European Economic Area, you will have access to an explicit consent mechanism within the Service that allows you to opt-in or opt-out of third-party data sharing. Your data will not be sold or shared with third parties without your explicit consent through this mechanism. However, we may still use your data for Service improvement and internal analytics as necessary for Service provision.
                </p>
              </section>

              {/* Privacy Policy Section */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                  <Shield className="h-6 w-6 text-primary" />
                  11. Privacy Policy
                </h2>
                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">11.1 Information We Collect</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  We collect information that you provide directly to us, including:
                </p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2 ml-4">
                  <li>Account information (name, email address, authentication credentials)</li>
                  <li>Debt information (balances, interest rates, payment amounts, creditor information)</li>
                  <li>Payment plan data and financial goals</li>
                  <li>Payment history and transaction records</li>
                  <li>Communication preferences and settings</li>
                  <li>Customer support communications</li>
                </ul>
                <p className="text-sm text-muted-foreground leading-relaxed mt-4 mb-4">
                  We also automatically collect certain information when you use the Service:
                </p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2 ml-4">
                  <li>Usage data (pages visited, features used, time spent)</li>
                  <li>Device information (browser type, operating system, IP address)</li>
                  <li>Log data (access times, error logs, performance data)</li>
                  <li>Cookies and similar tracking technologies (see Section 11.6)</li>
                </ul>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">11.2 How We Use Your Information</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2 ml-4">
                  <li>Provide, maintain, and improve the Service</li>
                  <li>Process transactions and manage your account</li>
                  <li>Calculate debt payoff plans and strategies</li>
                  <li>Send you service-related communications (notifications, updates, reminders)</li>
                  <li>Respond to your inquiries and provide customer support</li>
                  <li>Detect, prevent, and address technical issues and security threats</li>
                  <li>Comply with legal obligations and enforce our agreements</li>
                  <li>Conduct research and analytics (using anonymized data)</li>
                  <li>Personalize your experience and provide relevant content</li>
                </ul>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">11.3 Data Sharing and Disclosure</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We share your information as described in Section 10 (Data Retention and Third-Party Data Sharing). When we share data with third parties for commercial purposes, we anonymize and aggregate it to ensure your personal information cannot be identified. We may also share information with:
                </p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2 ml-4 mt-4">
                  <li>Service providers who assist us in operating the Service (payment processors, hosting providers, analytics services)</li>
                  <li>Legal authorities when required by law or to protect our rights</li>
                  <li>Business partners in connection with mergers, acquisitions, or asset sales</li>
                </ul>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">11.4 Data Security</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We implement appropriate technical and organizational security measures to protect your data against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure. While we strive to protect your data, we cannot guarantee absolute security.
                </p>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">11.5 Your Privacy Rights</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  You have the right to:
                </p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2 ml-4">
                  <li>Access your personal data</li>
                  <li>Correct inaccurate or incomplete data</li>
                  <li>Request deletion of your data (subject to legal obligations)</li>
                  <li>Object to processing of your data</li>
                  <li>Request restriction of processing</li>
                  <li>Data portability (export your data)</li>
                  <li>Withdraw consent at any time (where processing is based on consent)</li>
                </ul>
                <p className="text-sm text-muted-foreground leading-relaxed mt-4">
                  To exercise these rights, contact us at [YOUR CONTACT EMAIL]. We will respond to your request within 30 days.
                </p>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">11.6 Cookies and Tracking Technologies</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  We use cookies and similar tracking technologies to:
                </p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2 ml-4">
                  <li>Maintain your session and authentication status</li>
                  <li>Remember your preferences and settings</li>
                  <li>Analyze how you use the Service</li>
                  <li>Improve our services and user experience</li>
                </ul>
                <p className="text-sm text-muted-foreground leading-relaxed mt-4">
                  You can control cookies through your browser settings. However, disabling cookies may limit your ability to use certain features of the Service.
                </p>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">11.7 Children's Privacy</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The Service is not intended for users under the age of 18. We do not knowingly collect personal information from children under 18. If we become aware that we have collected information from a child under 18, we will delete that information immediately.
                </p>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">11.8 Changes to This Privacy Policy</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the updated policy on our website and updating the "Last updated" date. Your continued use of the Service after such changes constitutes acceptance of the updated Privacy Policy.
                </p>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">11.9 Contact Us About Privacy</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  If you have questions or concerns about our privacy practices or this Privacy Policy, please contact us at [YOUR CONTACT EMAIL] or [YOUR REGISTERED ADDRESS, CZECHIA].
                </p>
              </section>

              {/* GDPR Section */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                  <Shield className="h-6 w-6 text-primary" />
                  12. GDPR Compliance (EU Users)
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  If you are located in the European Union or European Economic Area, the following additional terms apply:
                </p>
                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">12.1 Your Rights</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  Under the General Data Protection Regulation (GDPR), you have the right to:
                </p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2 ml-4">
                  <li>Access your personal data</li>
                  <li>Rectify inaccurate data</li>
                  <li>Request erasure of your data</li>
                  <li>Object to processing of your data</li>
                  <li>Request restriction of processing</li>
                  <li>Data portability</li>
                  <li>Withdraw consent at any time</li>
                </ul>
                <p className="text-sm text-muted-foreground leading-relaxed mt-4">
                  To exercise these rights, contact us at [YOUR CONTACT EMAIL]. We will respond within 30 days.
                </p>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">12.2 Legal Basis</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We process your data based on: (1) your consent (which you may withdraw), (2) performance of our contract with you, (3) our legitimate interests in providing and improving the Service, and (4) compliance with legal obligations.
                </p>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">12.3 Data Controller</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  [YOUR COMPANY NAME], located at [YOUR REGISTERED ADDRESS, CZECHIA], is the data controller for your personal data.
                </p>
              </section>

              {/* Milestone Rewards */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                  <Trophy className="h-6 w-6 text-primary" />
                  13. Milestone Rewards Program (Pro Tier)
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  Pro subscribers may be eligible for milestone rewards upon meeting the following requirements:
                </p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2 ml-4">
                  <li>Active Pro subscription for at least 12 months</li>
                  <li>Minimum of 2 debts in your payoff plan</li>
                  <li>Original plan size of at least $50,000 USD</li>
                  <li>Submission of payment confirmations proving adherence to your plan</li>
                </ul>
                <p className="text-sm text-muted-foreground leading-relaxed mt-4 mb-4">
                  Reward amounts:
                </p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2 ml-4">
                  <li>6 months of adherence: $50 USD</li>
                  <li>9 months of adherence: $100 USD</li>
                  <li>12 months of adherence: $150 USD</li>
                </ul>
                <p className="text-sm text-muted-foreground leading-relaxed mt-4">
                  Rewards are applicable each year for qualifying Pro subscribers. For financial advisors, milestone rewards are provided as Owino subscription discounts rather than cash payments. All rewards are subject to verification and our sole discretion. We reserve the right to modify or discontinue the rewards program at any time.
                </p>
              </section>

              {/* Financial Advisors and Enterprise */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                  <Users className="h-6 w-6 text-primary" />
                  14. Financial Advisors and Enterprise Customers
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  Financial advisors and enterprise customers may be subject to separate agreements that supersede these Terms. If no separate agreement exists, these Terms apply.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  Financial advisors are responsible for:
                </p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2 ml-4">
                  <li>Compliance with all applicable professional regulations and standards</li>
                  <li>Obtaining necessary client consents for data input and processing</li>
                  <li>Ensuring accuracy of client data entered into the Service</li>
                  <li>Maintaining confidentiality of client information</li>
                </ul>
                <p className="text-sm text-muted-foreground leading-relaxed mt-4">
                  Enterprise customers with custom solutions may have different terms, limits, and conditions as specified in their separate agreement.
                </p>
              </section>

              {/* Account Termination */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                  <XCircle className="h-6 w-6 text-primary" />
                  15. Account Termination
                </h2>
                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">15.1 Termination by You</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  You may cancel your account at any time through your account settings or by contacting us. Cancellation takes effect at the end of your current billing period for paid subscriptions. You may export your data before cancellation.
                </p>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">15.2 Termination by Us</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  We may suspend or terminate your account immediately if you:
                </p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2 ml-4">
                  <li>Violate these Terms or any applicable laws</li>
                  <li>Engage in fraudulent, abusive, or illegal activity</li>
                  <li>Fail to pay subscription fees (after a grace period)</li>
                  <li>Misuse the Service or attempt to harm the Service or other users</li>
                </ul>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">15.3 Effect of Termination</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Upon termination: (1) your right to access and use the Service immediately ceases (for termination by us due to violation) or at the end of your billing period (for cancellation by you), (2) you may export your data for 30 days following termination, (3) we will permanently delete your data after our retention period, and (4) no refunds will be provided except as specified in Section 6.
                </p>
              </section>

              {/* Dispute Resolution */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                  <Gavel className="h-6 w-6 text-primary" />
                  16. Dispute Resolution and Governing Law
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  These Terms are governed by the laws of the Czech Republic and the European Union, as applicable. Any disputes arising from or relating to these Terms or the Service shall be subject to the exclusive jurisdiction of the courts of the Czech Republic, or, for EU-related matters, the competent courts of the European Union.
                </p>
              </section>

              {/* Modifications to Terms */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                  <Edit className="h-6 w-6 text-primary" />
                  17. Modifications to Terms
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We reserve the right to modify these Terms at any time. We will post the updated Terms on our website and provide at least 30 days' notice of material changes. Your continued use of the Service after the notice period constitutes acceptance of the modified Terms. If you do not agree to the modified Terms, you must stop using the Service and cancel your account before the changes take effect.
                </p>
              </section>

              {/* Miscellaneous */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                  <FileText className="h-6 w-6 text-primary" />
                  18. Miscellaneous
                </h2>
                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">18.1 Entire Agreement</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  These Terms, including the Privacy Policy set forth in Section 11, constitute the entire agreement between you and Owino regarding the Service.
                </p>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">18.2 Severability</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  If any provision of these Terms is found to be unenforceable, the remaining provisions will remain in full effect.
                </p>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">18.3 Waiver</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Our failure to enforce any provision of these Terms does not constitute a waiver of that provision.
                </p>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">18.4 Assignment</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  You may not assign or transfer these Terms or your account without our prior written consent. We may assign these Terms without restriction.
                </p>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">18.5 Contact Information</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  For questions about these Terms, please contact us at [YOUR CONTACT EMAIL] or [YOUR REGISTERED ADDRESS, CZECHIA].
                </p>
              </section>

              {/* Acknowledgment */}
              <div className="mt-12 p-6 bg-primary/10 border border-primary/20 rounded-xl">
                <p className="text-foreground font-medium">
                  By using the Service, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TermsOfService;

