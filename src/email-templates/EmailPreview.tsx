import WelcomeEmail from "./WelcomeEmail";
import MonthlySummaryEmail from "./MonthlySummaryEmail";
import PaymentReminderEmail from "./PaymentReminderEmail";
import AutoPaymentEmail from "./AutoPaymentEmail";

// Preview component to see the email templates in the browser
const EmailPreview = () => {
  return (
    <div className="min-h-screen bg-muted p-8">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Email Template Gallery</h1>
          <p className="text-muted-foreground">
            Preview all email templates. In production, these would be rendered to HTML and sent via Resend.
          </p>
        </div>

        {/* Welcome Email */}
        <section>
          <div className="mb-4">
            <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-2">
              Onboarding
            </span>
            <h2 className="text-xl font-semibold text-foreground">Welcome Email</h2>
            <p className="text-muted-foreground text-sm">
              Sent when a user creates their first payment plan
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <WelcomeEmail 
              userName="Sarah"
              planName="My Debt Freedom Plan"
              totalDebt="$47,500"
              projectedPayoffDate="March 2027"
            />
          </div>
        </section>

        {/* Monthly Summary */}
        <section>
          <div className="mb-4">
            <span className="inline-block px-3 py-1 bg-violet-500/10 text-violet-600 text-sm font-medium rounded-full mb-2">
              Monthly Digest
            </span>
            <h2 className="text-xl font-semibold text-foreground">Monthly Summary</h2>
            <p className="text-muted-foreground text-sm">
              Monthly recap of all payments, snowball effect, and savings
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <MonthlySummaryEmail 
              userName="Sarah"
              monthYear="December 2025"
              totalPaid="$2,847"
              paidPayments={4}
              missedPayments={0}
              snowballAmount="$412"
              interestSavedThisMonth="$89"
              totalSavedToDate="$1,240"
              debtsRemaining={3}
              progressPercent={42}
            />
          </div>
        </section>

        {/* Payment Reminder - 2 Days Before */}
        <section>
          <div className="mb-4">
            <span className="inline-block px-3 py-1 bg-blue-500/10 text-blue-600 text-sm font-medium rounded-full mb-2">
              Reminder
            </span>
            <h2 className="text-xl font-semibold text-foreground">Payment Reminder - 2 Days Before</h2>
            <p className="text-muted-foreground text-sm">
              Friendly reminder sent 2 days before payment is due
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <PaymentReminderEmail 
              userName="Sarah"
              debtName="Chase Credit Card"
              paymentAmount="$485"
              dueDate="January 20, 2026"
              urgency="upcoming"
            />
          </div>
        </section>

        {/* Payment Reminder - Due Today */}
        <section>
          <div className="mb-4">
            <span className="inline-block px-3 py-1 bg-amber-500/10 text-amber-600 text-sm font-medium rounded-full mb-2">
              Due Today
            </span>
            <h2 className="text-xl font-semibold text-foreground">Payment Reminder - Due Today</h2>
            <p className="text-muted-foreground text-sm">
              Notification sent on the day the payment is due
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <PaymentReminderEmail 
              userName="Sarah"
              debtName="Chase Credit Card"
              paymentAmount="$485"
              dueDate="January 18, 2026"
              urgency="today"
            />
          </div>
        </section>

        {/* Payment Warning - Overdue */}
        <section>
          <div className="mb-4">
            <span className="inline-block px-3 py-1 bg-red-500/10 text-red-600 text-sm font-medium rounded-full mb-2">
              Overdue Warning
            </span>
            <h2 className="text-xl font-semibold text-foreground">Payment Warning - 2 Days Overdue</h2>
            <p className="text-muted-foreground text-sm">
              Warning sent when payment is past due, includes plan recalculation notice
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <PaymentReminderEmail 
              userName="Sarah"
              debtName="Chase Credit Card"
              paymentAmount="$485"
              dueDate="January 16, 2026"
              urgency="overdue"
              daysSinceOverdue={2}
              minimumPayment="$125"
            />
          </div>
        </section>

        {/* Auto-Payment Confirmation */}
        <section>
          <div className="mb-4">
            <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-2">
              Auto-Pay
            </span>
            <h2 className="text-xl font-semibold text-foreground">Automatic Payment Confirmation</h2>
            <p className="text-muted-foreground text-sm">
              Confirmation sent when an automatic payment is successfully processed
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <AutoPaymentEmail 
              userName="Sarah"
              debtName="Chase Credit Card"
              paymentAmount="$485"
              paymentDate="January 15, 2026"
              remainingBalance="$4,215"
              nextPaymentDate="February 15, 2026"
              totalPaidThisYear="$1,940"
              monthsToPayoff={9}
            />
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center py-8 border-t border-border">
          <p className="text-muted-foreground text-sm">
            All templates use consistent styling and branding from the Owino design system.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default EmailPreview;
