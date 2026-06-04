import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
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
import { apiService, type CountryOut, type CurrencyOut } from "@/lib/api";

const GENDERS = [
  { value: "male", labelKey: "demographics.gender.male" },
  { value: "female", labelKey: "demographics.gender.female" },
  { value: "other", labelKey: "demographics.gender.other" },
  { value: "prefer-not-to-say", labelKey: "demographics.gender.preferNotToSay" },
];

const AGE_RANGES = ["18-24", "25-34", "35-44", "45-54", "55-64", "65+"];

const MARITAL_STATUSES = [
  { value: "single", labelKey: "demographics.maritalStatus.single" },
  { value: "married", labelKey: "demographics.maritalStatus.married" },
  { value: "divorced", labelKey: "demographics.maritalStatus.divorced" },
  { value: "widowed", labelKey: "demographics.maritalStatus.widowed" },
  { value: "domestic-partnership", labelKey: "demographics.maritalStatus.domesticPartnership" },
];

const INCOME_RANGES = [
  { value: "under-25k", labelKey: "demographics.incomeRange.under25k" },
  { value: "25k-50k", labelKey: "demographics.incomeRange.25k50k" },
  { value: "50k-75k", labelKey: "demographics.incomeRange.50k75k" },
  { value: "75k-100k", labelKey: "demographics.incomeRange.75k100k" },
  { value: "100k-150k", labelKey: "demographics.incomeRange.100k150k" },
  { value: "150k-plus", labelKey: "demographics.incomeRange.150kPlus" },
];

const EMPLOYMENT_STATUSES = [
  { value: "full-time", labelKey: "demographics.employment.fullTime" },
  { value: "part-time", labelKey: "demographics.employment.partTime" },
  { value: "self-employed", labelKey: "demographics.employment.selfEmployed" },
  { value: "unemployed", labelKey: "demographics.employment.unemployed" },
  { value: "retired", labelKey: "demographics.employment.retired" },
  { value: "student", labelKey: "demographics.employment.student" },
];

const DEPENDENTS_OPTIONS = [
  { value: "0", labelKey: "demographics.dependents.none" },
  { value: "1", labelKey: null },
  { value: "2", labelKey: null },
  { value: "3", labelKey: null },
  { value: "4-plus", labelKey: "demographics.dependents.fourPlus" },
];

const EDUCATION_LEVELS = [
  { value: "high-school", labelKey: "demographics.education.highSchool" },
  { value: "some-college", labelKey: "demographics.education.someCollege" },
  { value: "bachelors", labelKey: "demographics.education.bachelors" },
  { value: "masters", labelKey: "demographics.education.masters" },
  { value: "doctorate", labelKey: "demographics.education.doctorate" },
  { value: "trade-school", labelKey: "demographics.education.tradeSchool" },
];

const HOME_OWNERSHIP_OPTIONS = [
  { value: "own-outright", labelKey: "demographics.homeOwnership.ownOutright" },
  { value: "own-mortgage", labelKey: "demographics.homeOwnership.ownMortgage" },
  { value: "rent", labelKey: "demographics.homeOwnership.rent" },
  { value: "live-with-family", labelKey: "demographics.homeOwnership.liveWithFamily" },
];

const DEBT_TYPES = [
  { value: "credit-cards", labelKey: "demographics.primaryDebtType.creditCards" },
  { value: "student-loans", labelKey: "demographics.primaryDebtType.studentLoans" },
  { value: "medical", labelKey: "demographics.primaryDebtType.medical" },
  { value: "personal-loans", labelKey: "demographics.primaryDebtType.personalLoans" },
  { value: "auto-loans", labelKey: "demographics.primaryDebtType.autoLoans" },
  { value: "mixed", labelKey: "demographics.primaryDebtType.mixed" },
];

interface FirstSignInModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onComplete: (data: {
    countryId: number;
    currencyId: number;
    termsAccepted: boolean;
    gender?: string;
    ageRange?: string;
    maritalStatus?: string;
    incomeRange?: string;
    employmentStatus?: string;
    dependents?: string;
    educationLevel?: string;
    homeOwnership?: string;
    primaryDebtType?: string;
    euDataConsent?: boolean;
  }) => void | Promise<void>;
}

export function FirstSignInModal({
  open,
  onOpenChange,
  onComplete,
}: FirstSignInModalProps) {
  const { t } = useTranslation(["modals", "common"]);
  const [countryId, setCountryId] = useState<string>("");
  const [currencyId, setCurrencyId] = useState<string>("");
  const [gender, setGender] = useState<string>("");
  const [ageRange, setAgeRange] = useState<string>("");
  const [maritalStatus, setMaritalStatus] = useState<string>("");
  const [incomeRange, setIncomeRange] = useState<string>("");
  const [employmentStatus, setEmploymentStatus] = useState<string>("");
  const [dependents, setDependents] = useState<string>("");
  const [educationLevel, setEducationLevel] = useState<string>("");
  const [homeOwnership, setHomeOwnership] = useState<string>("");
  const [primaryDebtType, setPrimaryDebtType] = useState<string>("");
  const [euDataConsent, setEuDataConsent] = useState(false);
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [termsError, setTermsError] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [currencies, setCurrencies] = useState<CurrencyOut[]>([]);
  const [countries, setCountries] = useState<CountryOut[]>([]);
  const [currenciesLoading, setCurrenciesLoading] = useState(false);
  const [countriesLoading, setCountriesLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const selectedCountry = countries.find((c) => String(c.id) === countryId);
  const isEuCountry = selectedCountry?.euMember ?? false;
  const isFormValid = Boolean(countryId && currencyId && termsAgreed);

  // Reset state when modal opens
  useEffect(() => {
    if (open) {
      setCountryId("");
      setCurrencyId("");
      setGender("");
      setAgeRange("");
      setMaritalStatus("");
      setIncomeRange("");
      setEmploymentStatus("");
      setDependents("");
      setEducationLevel("");
      setHomeOwnership("");
      setPrimaryDebtType("");
      setEuDataConsent(false);
      setTermsAgreed(false);
      setTermsError(false);
      setShowSuccess(false);
    }
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }
    setCurrenciesLoading(true);
    setCountriesLoading(true);
    Promise.all([
      apiService.getCurrencies().then((res) => setCurrencies(res.items)).catch(() => setCurrencies([])),
      apiService.getCountries().then((res) => setCountries(res.items)).catch(() => setCountries([])),
    ]).finally(() => {
      setCurrenciesLoading(false);
      setCountriesLoading(false);
    });
  }, [open]);

  useEffect(() => {
    if (!countryId || currencies.length === 0 || countries.length === 0) {
      return;
    }
    const rowCountry = countries.find((c) => String(c.id) === countryId);
    const sym = rowCountry?.defaultCurrency?.symbol;
    if (!sym) {
      return;
    }
    const row = currencies.find((c) => c.symbol === sym);
    if (row) {
      setCurrencyId(String(row.id));
    }
  }, [countryId, currencies, countries]);

  const handleConfirm = async () => {
    if (submitting) {
      return;
    }
    if (!termsAgreed) {
      setTermsError(true);
      return;
    }
    const parsedCurrencyId = Number.parseInt(currencyId, 10);
    const parsedCountryId = Number.parseInt(countryId, 10);
    if (!Number.isFinite(parsedCurrencyId) || !Number.isFinite(parsedCountryId)) {
      return;
    }
    setSubmitting(true);
    try {
      await onComplete({
        countryId: parsedCountryId,
        currencyId: parsedCurrencyId,
        termsAccepted: termsAgreed,
        gender: gender || undefined,
        ageRange: ageRange || undefined,
        maritalStatus: maritalStatus || undefined,
        incomeRange: incomeRange || undefined,
        employmentStatus: employmentStatus || undefined,
        dependents: dependents || undefined,
        educationLevel: educationLevel || undefined,
        homeOwnership: homeOwnership || undefined,
        primaryDebtType: primaryDebtType || undefined,
        euDataConsent: isEuCountry ? euDataConsent : undefined,
      });
      setShowSuccess(true);
    } finally {
      setSubmitting(false);
    }
  };

  // Success State View
  if (showSuccess) {
    return (
      <Dialog modal={false} open={open} onOpenChange={onOpenChange}>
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
                  {t("modals:firstSignIn.successTitle")}
                </h3>
                <p className="text-muted-foreground max-w-sm">
                  {t("modals:firstSignIn.successDescription")}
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
                    <h4 className="font-semibold text-foreground mb-1">{t("modals:firstSignIn.nextStepTitle")}</h4>
                    <p className="text-sm text-muted-foreground">
                      {t("modals:firstSignIn.nextStepDescription")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Settings Info */}
              <p 
                className="text-xs text-muted-foreground animate-fade-in max-w-xs"
                style={{ animationDelay: "0.7s" }}
              >
                {t("modals:firstSignIn.preferencesNote")}
              </p>

              {/* Get Started Button */}
              <Button
                variant="hero"
                size="lg"
                className="gap-2 animate-fade-in"
                style={{ animationDelay: "0.9s" }}
                onClick={() => onOpenChange(false)}
              >
                {t("common:actions.getStarted")}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog modal={false} open={open} onOpenChange={onOpenChange}>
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
                  {t("modals:firstSignIn.welcomeTitle")}
                </DialogTitle>
                <DialogDescription className="text-muted-foreground mt-0.5">
                  {t("modals:firstSignIn.welcomeSubtitle")}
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
                {t("modals:firstSignIn.countryLabel")}
              </Label>
              <Select value={countryId || undefined} onValueChange={setCountryId} disabled={countriesLoading}>
                <SelectTrigger className={cn(
                  "h-11 transition-all duration-200",
                  countryId && "border-primary/50 bg-primary/5"
                )}>
                  <SelectValue placeholder={countriesLoading ? t("modals:firstSignIn.countryLoading") : t("modals:firstSignIn.countryPlaceholder")} />
                </SelectTrigger>
                <SelectContent className="z-[200] max-h-[280px]">
                  {countries.map((c) => (
                    <SelectItem key={c.id} value={String(c.id)}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Currency Selection */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-sm font-medium">
                <Wallet className="h-4 w-4 text-primary" />
                {t("modals:firstSignIn.currencyLabel")}
              </Label>
              <Select
                value={currencyId || undefined}
                onValueChange={setCurrencyId}
                disabled={currenciesLoading}
              >
                <SelectTrigger className={cn(
                  "h-11 transition-all duration-200",
                  currencyId && "border-primary/50 bg-primary/5"
                )}>
                  <SelectValue placeholder={currenciesLoading ? t("modals:firstSignIn.currencyLoading") : t("modals:firstSignIn.currencyPlaceholder")} />
                </SelectTrigger>
                <SelectContent className="z-[200] max-h-[280px]">
                  {currencies.map((c) => (
                    <SelectItem key={c.id} value={String(c.id)}>
                      <span className="flex items-center gap-2">
                        <span className="font-medium">{c.displaySymbol}</span>
                        <span>{c.name}</span>
                        <span className="text-muted-foreground">({c.symbol})</span>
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
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{t("modals:firstSignIn.optionalSection")}</span>
              <div className="flex-1 h-px bg-border" />
            </div>

            <div className="grid grid-cols-4 gap-3">
              {/* Gender Selection */}
              <div className="space-y-1.5">
                <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <Users className="h-3 w-3" />
                  {t("modals:firstSignIn.gender")}
                </Label>
                <Select value={gender} onValueChange={setGender}>
                  <SelectTrigger className={cn(
                    "h-10 text-sm transition-all duration-200",
                    gender && "border-primary/50 bg-primary/5"
                  )}>
                    <SelectValue placeholder={t("common:actions.select")} />
                  </SelectTrigger>
                  <SelectContent>
                    {GENDERS.map((g) => (
                      <SelectItem key={g.value} value={g.value}>
                        {t(`common:${g.labelKey}`)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Age Range Selection */}
              <div className="space-y-1.5">
                <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  {t("modals:firstSignIn.ageRange")}
                </Label>
                <Select value={ageRange} onValueChange={setAgeRange}>
                  <SelectTrigger className={cn(
                    "h-10 text-sm transition-all duration-200",
                    ageRange && "border-primary/50 bg-primary/5"
                  )}>
                    <SelectValue placeholder={t("common:actions.select")} />
                  </SelectTrigger>
                  <SelectContent>
                    {AGE_RANGES.map((value) => (
                      <SelectItem key={value} value={value}>
                        {t(`common:demographics.ageRange.${value}`)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Marital Status */}
              <div className="space-y-1.5">
                <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <Heart className="h-3 w-3" />
                  {t("modals:firstSignIn.maritalStatus")}
                </Label>
                <Select value={maritalStatus} onValueChange={setMaritalStatus}>
                  <SelectTrigger className={cn(
                    "h-10 text-sm transition-all duration-200",
                    maritalStatus && "border-primary/50 bg-primary/5"
                  )}>
                    <SelectValue placeholder={t("common:actions.select")} />
                  </SelectTrigger>
                  <SelectContent>
                    {MARITAL_STATUSES.map((m) => (
                      <SelectItem key={m.value} value={m.value}>
                        {t(`common:${m.labelKey}`)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Employment Status */}
              <div className="space-y-1.5">
                <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <Briefcase className="h-3 w-3" />
                  {t("modals:firstSignIn.employment")}
                </Label>
                <Select value={employmentStatus} onValueChange={setEmploymentStatus}>
                  <SelectTrigger className={cn(
                    "h-10 text-sm transition-all duration-200",
                    employmentStatus && "border-primary/50 bg-primary/5"
                  )}>
                    <SelectValue placeholder={t("common:actions.select")} />
                  </SelectTrigger>
                  <SelectContent>
                    {EMPLOYMENT_STATUSES.map((e) => (
                      <SelectItem key={e.value} value={e.value}>
                        {t(`common:${e.labelKey}`)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Income Range */}
              <div className="space-y-1.5">
                <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <DollarSign className="h-3 w-3" />
                  {t("modals:firstSignIn.incomeRange")}
                </Label>
                <Select value={incomeRange} onValueChange={setIncomeRange}>
                  <SelectTrigger className={cn(
                    "h-10 text-sm transition-all duration-200",
                    incomeRange && "border-primary/50 bg-primary/5"
                  )}>
                    <SelectValue placeholder={t("common:actions.select")} />
                  </SelectTrigger>
                  <SelectContent>
                    {INCOME_RANGES.map((i) => (
                      <SelectItem key={i.value} value={i.value}>
                        {t(`common:${i.labelKey}`)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Education Level */}
              <div className="space-y-1.5">
                <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <GraduationCap className="h-3 w-3" />
                  {t("modals:firstSignIn.education")}
                </Label>
                <Select value={educationLevel} onValueChange={setEducationLevel}>
                  <SelectTrigger className={cn(
                    "h-10 text-sm transition-all duration-200",
                    educationLevel && "border-primary/50 bg-primary/5"
                  )}>
                    <SelectValue placeholder={t("common:actions.select")} />
                  </SelectTrigger>
                  <SelectContent>
                    {EDUCATION_LEVELS.map((e) => (
                      <SelectItem key={e.value} value={e.value}>
                        {t(`common:${e.labelKey}`)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Home Ownership */}
              <div className="space-y-1.5">
                <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <Home className="h-3 w-3" />
                  {t("modals:firstSignIn.home")}
                </Label>
                <Select value={homeOwnership} onValueChange={setHomeOwnership}>
                  <SelectTrigger className={cn(
                    "h-10 text-sm transition-all duration-200",
                    homeOwnership && "border-primary/50 bg-primary/5"
                  )}>
                    <SelectValue placeholder={t("common:actions.select")} />
                  </SelectTrigger>
                  <SelectContent>
                    {HOME_OWNERSHIP_OPTIONS.map((h) => (
                      <SelectItem key={h.value} value={h.value}>
                        {t(`common:${h.labelKey}`)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Dependents */}
              <div className="space-y-1.5">
                <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <Baby className="h-3 w-3" />
                  {t("modals:firstSignIn.dependents")}
                </Label>
                <Select value={dependents} onValueChange={setDependents}>
                  <SelectTrigger className={cn(
                    "h-10 text-sm transition-all duration-200",
                    dependents && "border-primary/50 bg-primary/5"
                  )}>
                    <SelectValue placeholder={t("common:actions.select")} />
                  </SelectTrigger>
                  <SelectContent>
                    {DEPENDENTS_OPTIONS.map((d) => (
                      <SelectItem key={d.value} value={d.value}>
                        {d.labelKey ? t(`common:${d.labelKey}`) : d.value}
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
                {t("modals:firstSignIn.primaryDebtType")}
              </Label>
              <Select value={primaryDebtType} onValueChange={setPrimaryDebtType}>
                <SelectTrigger className={cn(
                  "h-10 text-sm transition-all duration-200",
                  primaryDebtType && "border-primary/50 bg-primary/5"
                )}>
                  <SelectValue placeholder={t("modals:firstSignIn.primaryDebtPlaceholder")} />
                </SelectTrigger>
                <SelectContent>
                  {DEBT_TYPES.map((d) => (
                    <SelectItem key={d.value} value={d.value}>
                      {t(`common:${d.labelKey}`)}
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
                    {t("modals:firstSignIn.euHelpTitle")}
                    <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                  </h4>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {t("modals:firstSignIn.euHelpSubtitle")}
                  </p>
                </div>
              </div>

              <div 
                className={cn(
                  "flex items-start gap-3 p-3 rounded-lg border-2 transition-all duration-200 cursor-pointer",
                  euDataConsent
                    ? "border-primary bg-primary/10 shadow-md"
                    : "border-border hover:border-primary/40 hover:bg-primary/5"
                )}
                onClick={() => setEuDataConsent(!euDataConsent)}
              >
                <Checkbox
                  id="eu-data-consent"
                  checked={euDataConsent}
                  onCheckedChange={(checked) => setEuDataConsent(checked as boolean)}
                  className="mt-0.5"
                />
                <div className="flex-1">
                  <Label 
                    htmlFor="eu-data-consent"
                    className="text-sm font-medium cursor-pointer flex items-center gap-2"
                  >
                    {t("modals:firstSignIn.euConsentLabel")}
                    {euDataConsent && <CheckCircle2 className="h-4 w-4 text-primary" />}
                  </Label>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    {t("modals:firstSignIn.euConsentDescription")}
                  </p>
                  
                  {/* Benefits when enabled */}
                  {euDataConsent && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1 text-xs text-primary font-medium bg-primary/10 px-2 py-0.5 rounded-full">
                        <TrendingUp className="h-3 w-3" />
                        {t("modals:firstSignIn.betterInsights")}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-primary font-medium bg-primary/10 px-2 py-0.5 rounded-full">
                        <Users className="h-3 w-3" />
                        {t("modals:firstSignIn.helpCommunity")}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <p className="text-xs text-muted-foreground text-center">
                {t("modals:firstSignIn.euChangeNote")}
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
                {t("modals:firstSignIn.termsLabel")}{" "}
                <a 
                  href="/terms" 
                  target="_blank" 
                  className="text-primary hover:underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  {t("modals:firstSignIn.termsOfService")}
                </a>
                {" "}{t("modals:firstSignIn.and")}{" "}
                <a 
                  href="/privacy" 
                  target="_blank" 
                  className="text-primary hover:underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  {t("modals:firstSignIn.privacyPolicy")}
                </a>
              </Label>
              {termsError && !termsAgreed && (
                <p className="text-xs text-destructive mt-1">
                  {t("modals:firstSignIn.termsRequired")}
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
            disabled={!isFormValid || submitting}
          >
            {submitting ? t("modals:firstSignIn.saving") : t("modals:firstSignIn.continue")}
            <ArrowRight className="h-4 w-4" />
          </Button>

          {/* Privacy Note */}
          <p className="text-xs text-center text-muted-foreground">
            {t("modals:firstSignIn.privacyNote")}
          </p>
        </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
