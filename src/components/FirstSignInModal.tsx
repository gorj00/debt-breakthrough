import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Globe,
  Wallet,
  Users,
  Calendar,
  Heart,
  TrendingUp,
  Gift,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Plus,
  Rocket,
  PartyPopper,
  Briefcase,
  GraduationCap,
  Home,
  DollarSign,
  CreditCard,
  Baby,
} from "lucide-react";
import { cn } from "@/lib/utils";

// EU countries list
const EU_COUNTRIES = [
  "Austria", "Belgium", "Bulgaria", "Croatia", "Cyprus", "Czech Republic",
  "Denmark", "Estonia", "Finland", "France", "Germany", "Greece", "Hungary",
  "Ireland", "Italy", "Latvia", "Lithuania", "Luxembourg", "Malta",
  "Netherlands", "Poland", "Portugal", "Romania", "Slovakia", "Slovenia",
  "Spain", "Sweden"
];

// Popular countries list
const COUNTRIES = [
  "United States", "United Kingdom", "Canada", "Australia",
  ...EU_COUNTRIES,
  "Switzerland", "Norway", "New Zealand", "Japan", "Singapore", "Brazil",
  "Mexico", "India", "South Africa", "United Arab Emirates"
].sort();

// Currencies list
const CURRENCIES = [
  { code: "USD", name: "US Dollar", symbol: "$" },
  { code: "EUR", name: "Euro", symbol: "€" },
  { code: "GBP", name: "British Pound", symbol: "£" },
  { code: "CAD", name: "Canadian Dollar", symbol: "C$" },
  { code: "AUD", name: "Australian Dollar", symbol: "A$" },
  { code: "CHF", name: "Swiss Franc", symbol: "CHF" },
  { code: "JPY", name: "Japanese Yen", symbol: "¥" },
  { code: "CNY", name: "Chinese Yuan", symbol: "¥" },
  { code: "INR", name: "Indian Rupee", symbol: "₹" },
  { code: "BRL", name: "Brazilian Real", symbol: "R$" },
  { code: "MXN", name: "Mexican Peso", symbol: "$" },
  { code: "SGD", name: "Singapore Dollar", symbol: "S$" },
  { code: "NZD", name: "New Zealand Dollar", symbol: "NZ$" },
  { code: "SEK", name: "Swedish Krona", symbol: "kr" },
  { code: "NOK", name: "Norwegian Krone", symbol: "kr" },
  { code: "DKK", name: "Danish Krone", symbol: "kr" },
  { code: "PLN", name: "Polish Złoty", symbol: "zł" },
  { code: "ZAR", name: "South African Rand", symbol: "R" },
  { code: "AED", name: "UAE Dirham", symbol: "د.إ" },
];

// Gender options
const GENDERS = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
  { value: "prefer-not-to-say", label: "Prefer not to say" },
];

// Age range options
const AGE_RANGES = [
  { value: "18-24", label: "18-24" },
  { value: "25-34", label: "25-34" },
  { value: "35-44", label: "35-44" },
  { value: "45-54", label: "45-54" },
  { value: "55-64", label: "55-64" },
  { value: "65+", label: "65+" },
];

// Marital status options
const MARITAL_STATUSES = [
  { value: "single", label: "Single" },
  { value: "married", label: "Married" },
  { value: "divorced", label: "Divorced" },
  { value: "widowed", label: "Widowed" },
  { value: "domestic-partnership", label: "Domestic Partnership" },
];

// Income range options
const INCOME_RANGES = [
  { value: "under-25k", label: "Under $25,000" },
  { value: "25k-50k", label: "$25,000 - $50,000" },
  { value: "50k-75k", label: "$50,000 - $75,000" },
  { value: "75k-100k", label: "$75,000 - $100,000" },
  { value: "100k-150k", label: "$100,000 - $150,000" },
  { value: "150k-plus", label: "$150,000+" },
];

// Employment status options
const EMPLOYMENT_STATUSES = [
  { value: "full-time", label: "Full-time employed" },
  { value: "part-time", label: "Part-time employed" },
  { value: "self-employed", label: "Self-employed" },
  { value: "unemployed", label: "Unemployed" },
  { value: "retired", label: "Retired" },
  { value: "student", label: "Student" },
];

// Number of dependents options
const DEPENDENTS_OPTIONS = [
  { value: "0", label: "None" },
  { value: "1", label: "1" },
  { value: "2", label: "2" },
  { value: "3", label: "3" },
  { value: "4-plus", label: "4 or more" },
];

// Education level options
const EDUCATION_LEVELS = [
  { value: "high-school", label: "High School" },
  { value: "some-college", label: "Some College" },
  { value: "bachelors", label: "Bachelor's Degree" },
  { value: "masters", label: "Master's Degree" },
  { value: "doctorate", label: "Doctorate" },
  { value: "trade-school", label: "Trade/Vocational" },
];

// Home ownership options
const HOME_OWNERSHIP_OPTIONS = [
  { value: "own-outright", label: "Own (no mortgage)" },
  { value: "own-mortgage", label: "Own (with mortgage)" },
  { value: "rent", label: "Rent" },
  { value: "live-with-family", label: "Live with family" },
];

// Primary debt type options
const DEBT_TYPES = [
  { value: "credit-cards", label: "Credit Cards" },
  { value: "student-loans", label: "Student Loans" },
  { value: "medical", label: "Medical Debt" },
  { value: "personal-loans", label: "Personal Loans" },
  { value: "auto-loans", label: "Auto Loans" },
  { value: "mixed", label: "Mixed/Multiple Types" },
];

interface FirstSignInModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onComplete: (data: {
    country: string;
    currency: string;
    gender?: string;
    ageRange?: string;
    maritalStatus?: string;
    incomeRange?: string;
    employmentStatus?: string;
    dependents?: string;
    educationLevel?: string;
    homeOwnership?: string;
    primaryDebtType?: string;
    dataConsent?: boolean;
  }) => void;
}

export function FirstSignInModal({
  open,
  onOpenChange,
  onComplete,
}: FirstSignInModalProps) {
  const [country, setCountry] = useState<string>("");
  const [currency, setCurrency] = useState<string>("");
  const [gender, setGender] = useState<string>("");
  const [ageRange, setAgeRange] = useState<string>("");
  const [maritalStatus, setMaritalStatus] = useState<string>("");
  const [incomeRange, setIncomeRange] = useState<string>("");
  const [employmentStatus, setEmploymentStatus] = useState<string>("");
  const [dependents, setDependents] = useState<string>("");
  const [educationLevel, setEducationLevel] = useState<string>("");
  const [homeOwnership, setHomeOwnership] = useState<string>("");
  const [primaryDebtType, setPrimaryDebtType] = useState<string>("");
  const [dataConsent, setDataConsent] = useState(false);
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [termsError, setTermsError] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const isEuCountry = EU_COUNTRIES.includes(country);
  const isFormValid = country && currency && termsAgreed;

  // Reset state when modal opens
  useEffect(() => {
    if (open) {
      setCountry("");
      setCurrency("");
      setGender("");
      setAgeRange("");
      setMaritalStatus("");
      setIncomeRange("");
      setEmploymentStatus("");
      setDependents("");
      setEducationLevel("");
      setHomeOwnership("");
      setPrimaryDebtType("");
      setDataConsent(false);
      setTermsAgreed(false);
      setTermsError(false);
      setShowSuccess(false);
    }
  }, [open]);

  // Auto-select currency based on country
  useEffect(() => {
    if (country === "United States") setCurrency("USD");
    else if (country === "United Kingdom") setCurrency("GBP");
    else if (country === "Canada") setCurrency("CAD");
    else if (country === "Australia") setCurrency("AUD");
    else if (country === "Switzerland") setCurrency("CHF");
    else if (country === "Japan") setCurrency("JPY");
    else if (country === "Singapore") setCurrency("SGD");
    else if (country === "New Zealand") setCurrency("NZD");
    else if (country === "Brazil") setCurrency("BRL");
    else if (country === "Mexico") setCurrency("MXN");
    else if (country === "India") setCurrency("INR");
    else if (country === "South Africa") setCurrency("ZAR");
    else if (country === "United Arab Emirates") setCurrency("AED");
    else if (country === "Norway") setCurrency("NOK");
    else if (country === "Sweden") setCurrency("SEK");
    else if (country === "Denmark") setCurrency("DKK");
    else if (country === "Poland") setCurrency("PLN");
    else if (EU_COUNTRIES.includes(country)) setCurrency("EUR");
  }, [country]);

  const handleConfirm = () => {
    if (!termsAgreed) {
      setTermsError(true);
      return;
    }
    setShowSuccess(true);
    onComplete({
      country,
      currency,
      gender: gender || undefined,
      ageRange: ageRange || undefined,
      maritalStatus: maritalStatus || undefined,
      incomeRange: incomeRange || undefined,
      employmentStatus: employmentStatus || undefined,
      dependents: dependents || undefined,
      educationLevel: educationLevel || undefined,
      homeOwnership: homeOwnership || undefined,
      primaryDebtType: primaryDebtType || undefined,
      dataConsent: isEuCountry ? dataConsent : undefined,
    });
  };

  // Success State View
  if (showSuccess) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-[480px] p-0 overflow-hidden bg-background border-border">
          <div className="relative py-12 px-6">
            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-20 -left-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl animate-pulse" />
              <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "0.5s" }} />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-violet-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
            </div>

            {/* Success Content */}
            <div className="relative z-10 flex flex-col items-center text-center space-y-6">
              {/* Animated Check Circle */}
              <div className="relative">
                {/* Outer ring animation */}
                <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" style={{ animationDuration: "1.5s" }} />
                {/* Middle ring */}
                <div className="absolute -inset-3 rounded-full border-4 border-primary/30 animate-[spin_3s_linear_infinite]" />
                {/* Inner circle with icon */}
                <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-primary to-emerald-500 flex items-center justify-center shadow-lg shadow-primary/30 animate-scale-in">
                  <Rocket className="h-10 w-10 text-white animate-fade-in" style={{ animationDelay: "0.2s" }} />
                </div>
                {/* Sparkle decorations */}
                <Sparkles className="absolute -top-2 -right-2 h-5 w-5 text-amber-400 animate-bounce" style={{ animationDelay: "0.3s" }} />
                <PartyPopper className="absolute -bottom-1 -left-3 h-5 w-5 text-primary animate-bounce" style={{ animationDelay: "0.5s" }} />
              </div>

              {/* Welcome Message */}
              <div className="animate-fade-in space-y-2" style={{ animationDelay: "0.3s" }}>
                <h3 className="text-2xl font-bold text-foreground">
                  Welcome to Owino!
                </h3>
                <p className="text-muted-foreground max-w-sm">
                  Your account is all set up and ready to go.
                </p>
              </div>

              {/* Next Steps Card */}
              <div 
                className="w-full max-w-sm animate-fade-in rounded-xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 p-5"
                style={{ animationDelay: "0.5s" }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-primary/20 shrink-0">
                    <Plus className="h-5 w-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-semibold text-foreground mb-1">Create Your First Plan</h4>
                    <p className="text-sm text-muted-foreground">
                      Start by creating a debt payoff plan and adding your debts to begin your journey to financial freedom.
                    </p>
                  </div>
                </div>
              </div>

              {/* Settings Info */}
              <p 
                className="text-xs text-muted-foreground animate-fade-in max-w-xs"
                style={{ animationDelay: "0.7s" }}
              >
                You can update your preferences anytime in your profile settings.
              </p>

              {/* Get Started Button */}
              <Button
                variant="hero"
                size="lg"
                className="gap-2 animate-fade-in"
                style={{ animationDelay: "0.9s" }}
                onClick={() => onOpenChange(false)}
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[720px] max-h-[90vh] p-0 overflow-hidden bg-background border-border">
        {/* Scrollable content wrapper */}
        <div className="max-h-[90vh] overflow-y-auto">
        {/* Header with gradient */}
        <div className="px-6 py-5 bg-gradient-to-r from-primary/5 via-violet-500/5 to-primary/10 border-b border-primary/10">
          <DialogHeader>
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-primary to-emerald-500 shadow-lg shadow-primary/20">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <div>
                <DialogTitle className="text-xl font-bold">
                  Welcome to Owino!
                </DialogTitle>
                <DialogDescription className="text-muted-foreground mt-0.5">
                  Let's personalize your experience
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>
        </div>

        <div className="px-6 py-6 space-y-5">
          {/* Required Fields - Country & Currency */}
          <div className="grid grid-cols-2 gap-4">
            {/* Country Selection */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-sm font-medium">
                <Globe className="h-4 w-4 text-primary" />
                Country of Residence
              </Label>
              <Select value={country} onValueChange={setCountry}>
                <SelectTrigger className={cn(
                  "h-11 transition-all duration-200",
                  country && "border-primary/50 bg-primary/5"
                )}>
                  <SelectValue placeholder="Select country" />
                </SelectTrigger>
                <SelectContent className="max-h-[280px]">
                  {COUNTRIES.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Currency Selection */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-sm font-medium">
                <Wallet className="h-4 w-4 text-primary" />
                Main Currency
              </Label>
              <Select value={currency} onValueChange={setCurrency}>
                <SelectTrigger className={cn(
                  "h-11 transition-all duration-200",
                  currency && "border-primary/50 bg-primary/5"
                )}>
                  <SelectValue placeholder="Select currency" />
                </SelectTrigger>
                <SelectContent className="max-h-[280px]">
                  {CURRENCIES.map((c) => (
                    <SelectItem key={c.code} value={c.code}>
                      <span className="flex items-center gap-2">
                        <span className="font-medium">{c.symbol}</span>
                        <span>{c.name}</span>
                        <span className="text-muted-foreground">({c.code})</span>
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Optional Demographics Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Optional — Help us personalize your experience</span>
              <div className="flex-1 h-px bg-border" />
            </div>

            <div className="grid grid-cols-4 gap-3">
              {/* Gender Selection */}
              <div className="space-y-1.5">
                <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <Users className="h-3 w-3" />
                  Gender
                </Label>
                <Select value={gender} onValueChange={setGender}>
                  <SelectTrigger className={cn(
                    "h-10 text-sm transition-all duration-200",
                    gender && "border-primary/50 bg-primary/5"
                  )}>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {GENDERS.map((g) => (
                      <SelectItem key={g.value} value={g.value}>
                        {g.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Age Range Selection */}
              <div className="space-y-1.5">
                <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  Age Range
                </Label>
                <Select value={ageRange} onValueChange={setAgeRange}>
                  <SelectTrigger className={cn(
                    "h-10 text-sm transition-all duration-200",
                    ageRange && "border-primary/50 bg-primary/5"
                  )}>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {AGE_RANGES.map((a) => (
                      <SelectItem key={a.value} value={a.value}>
                        {a.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Marital Status */}
              <div className="space-y-1.5">
                <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <Heart className="h-3 w-3" />
                  Marital Status
                </Label>
                <Select value={maritalStatus} onValueChange={setMaritalStatus}>
                  <SelectTrigger className={cn(
                    "h-10 text-sm transition-all duration-200",
                    maritalStatus && "border-primary/50 bg-primary/5"
                  )}>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {MARITAL_STATUSES.map((m) => (
                      <SelectItem key={m.value} value={m.value}>
                        {m.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Employment Status */}
              <div className="space-y-1.5">
                <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <Briefcase className="h-3 w-3" />
                  Employment
                </Label>
                <Select value={employmentStatus} onValueChange={setEmploymentStatus}>
                  <SelectTrigger className={cn(
                    "h-10 text-sm transition-all duration-200",
                    employmentStatus && "border-primary/50 bg-primary/5"
                  )}>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {EMPLOYMENT_STATUSES.map((e) => (
                      <SelectItem key={e.value} value={e.value}>
                        {e.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Income Range */}
              <div className="space-y-1.5">
                <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <DollarSign className="h-3 w-3" />
                  Income Range
                </Label>
                <Select value={incomeRange} onValueChange={setIncomeRange}>
                  <SelectTrigger className={cn(
                    "h-10 text-sm transition-all duration-200",
                    incomeRange && "border-primary/50 bg-primary/5"
                  )}>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {INCOME_RANGES.map((i) => (
                      <SelectItem key={i.value} value={i.value}>
                        {i.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Education Level */}
              <div className="space-y-1.5">
                <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <GraduationCap className="h-3 w-3" />
                  Education
                </Label>
                <Select value={educationLevel} onValueChange={setEducationLevel}>
                  <SelectTrigger className={cn(
                    "h-10 text-sm transition-all duration-200",
                    educationLevel && "border-primary/50 bg-primary/5"
                  )}>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {EDUCATION_LEVELS.map((e) => (
                      <SelectItem key={e.value} value={e.value}>
                        {e.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Home Ownership */}
              <div className="space-y-1.5">
                <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <Home className="h-3 w-3" />
                  Home
                </Label>
                <Select value={homeOwnership} onValueChange={setHomeOwnership}>
                  <SelectTrigger className={cn(
                    "h-10 text-sm transition-all duration-200",
                    homeOwnership && "border-primary/50 bg-primary/5"
                  )}>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {HOME_OWNERSHIP_OPTIONS.map((h) => (
                      <SelectItem key={h.value} value={h.value}>
                        {h.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Dependents */}
              <div className="space-y-1.5">
                <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <Baby className="h-3 w-3" />
                  Dependents
                </Label>
                <Select value={dependents} onValueChange={setDependents}>
                  <SelectTrigger className={cn(
                    "h-10 text-sm transition-all duration-200",
                    dependents && "border-primary/50 bg-primary/5"
                  )}>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {DEPENDENTS_OPTIONS.map((d) => (
                      <SelectItem key={d.value} value={d.value}>
                        {d.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Primary Debt Type - Full Width */}
            <div className="space-y-1.5">
              <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <CreditCard className="h-3 w-3" />
                Primary Debt Type
              </Label>
              <Select value={primaryDebtType} onValueChange={setPrimaryDebtType}>
                <SelectTrigger className={cn(
                  "h-10 text-sm transition-all duration-200",
                  primaryDebtType && "border-primary/50 bg-primary/5"
                )}>
                  <SelectValue placeholder="What type of debt are you primarily focused on?" />
                </SelectTrigger>
                <SelectContent>
                  {DEBT_TYPES.map((d) => (
                    <SelectItem key={d.value} value={d.value}>
                      {d.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* EU GDPR Consent Section - Made more inviting */}
          {isEuCountry && (
            <div className="animate-fade-in rounded-xl border-2 border-primary/20 bg-gradient-to-br from-primary/5 via-emerald-500/5 to-primary/10 p-4 space-y-3">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-emerald-500 shadow-md shrink-0">
                  <Gift className="h-4 w-4 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-sm flex items-center gap-2">
                    Help Us Help You
                    <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                  </h4>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Join our mission to make debt freedom accessible to everyone.
                  </p>
                </div>
              </div>

              <div 
                className={cn(
                  "flex items-start gap-3 p-3 rounded-lg border-2 transition-all duration-200 cursor-pointer",
                  dataConsent 
                    ? "border-primary bg-primary/10 shadow-md" 
                    : "border-border hover:border-primary/40 hover:bg-primary/5"
                )}
                onClick={() => setDataConsent(!dataConsent)}
              >
                <Checkbox
                  id="data-consent"
                  checked={dataConsent}
                  onCheckedChange={(checked) => setDataConsent(checked as boolean)}
                  className="mt-0.5"
                />
                <div className="flex-1">
                  <Label 
                    htmlFor="data-consent" 
                    className="text-sm font-medium cursor-pointer flex items-center gap-2"
                  >
                    Contribute to Better Financial Tools
                    {dataConsent && <CheckCircle2 className="h-4 w-4 text-primary" />}
                  </Label>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    Share anonymized insights to help us build smarter features. Your personal data stays private—always.
                  </p>
                  
                  {/* Benefits when enabled */}
                  {dataConsent && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1 text-xs text-primary font-medium bg-primary/10 px-2 py-0.5 rounded-full">
                        <TrendingUp className="h-3 w-3" />
                        Better insights
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-primary font-medium bg-primary/10 px-2 py-0.5 rounded-full">
                        <Users className="h-3 w-3" />
                        Help the community
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <p className="text-xs text-muted-foreground text-center">
                You can change this anytime in your profile settings.
              </p>
            </div>
          )}

          {/* Terms & Services Agreement */}
          <div 
            className={cn(
              "flex items-start gap-3 p-3 rounded-lg border-2 transition-all duration-200 cursor-pointer",
              termsError && !termsAgreed
                ? "border-destructive bg-destructive/10 animate-shake" 
                : termsAgreed 
                  ? "border-primary bg-primary/5" 
                  : "border-border hover:border-primary/40"
            )}
            onClick={() => {
              setTermsAgreed(!termsAgreed);
              setTermsError(false);
            }}
          >
            <Checkbox
              id="terms-agreement"
              checked={termsAgreed}
              onCheckedChange={(checked) => {
                setTermsAgreed(checked as boolean);
                setTermsError(false);
              }}
              className={cn(
                "mt-0.5",
                termsError && !termsAgreed && "border-destructive"
              )}
            />
            <div className="flex-1">
              <Label 
                htmlFor="terms-agreement" 
                className={cn(
                  "text-sm font-medium cursor-pointer",
                  termsError && !termsAgreed && "text-destructive"
                )}
              >
                I agree to the{" "}
                <a 
                  href="/terms" 
                  target="_blank" 
                  className="text-primary hover:underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  Terms of Service
                </a>
                {" "}and{" "}
                <a 
                  href="/privacy" 
                  target="_blank" 
                  className="text-primary hover:underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  Privacy Policy
                </a>
              </Label>
              {termsError && !termsAgreed && (
                <p className="text-xs text-destructive mt-1">
                  You must agree to continue
                </p>
              )}
            </div>
            {termsAgreed && (
              <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
            )}
          </div>

          {/* Confirm Button */}
          <Button
            variant="hero"
            size="lg"
            className="w-full gap-2"
            onClick={handleConfirm}
          >
            Continue to Dashboard
            <ArrowRight className="h-4 w-4" />
          </Button>

          {/* Privacy Note */}
          <p className="text-xs text-center text-muted-foreground">
            Your information is stored securely and used only to personalize your experience.
          </p>
        </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
