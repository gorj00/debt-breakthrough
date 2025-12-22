import WelcomeEmail from "./WelcomeEmail";

// Preview component to see the email template in the browser
const EmailPreview = () => {
  return (
    <div className="min-h-screen bg-muted p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 p-4 bg-card rounded-lg border border-border">
          <h1 className="text-xl font-semibold text-foreground mb-2">Email Template Preview</h1>
          <p className="text-muted-foreground text-sm">
            This is a preview of the Welcome Email template. In production, this would be rendered 
            to HTML and sent via Resend.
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
      </div>
    </div>
  );
};

export default EmailPreview;
