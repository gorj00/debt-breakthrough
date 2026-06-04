import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Baby,
  Briefcase,
  Calendar,
  CheckCircle2,
  CreditCard,
  DollarSign,
  Gift,
  Globe,
  GraduationCap,
  Heart,
  Home,
  Loader2,
  Save,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import SettingsLayout from "@/layouts/SettingsLayout";
import { apiService, ApiHttpError, type UserProfileOut } from "@/lib/api";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import i18n from "@/i18n";

const GENDERS = [
  { value: "male", labelKey: "common:demographics.gender.male" },
  { value: "female", labelKey: "common:demographics.gender.female" },
  { value: "other", labelKey: "common:demographics.gender.other" },
  { value: "prefer-not-to-say", labelKey: "common:demographics.gender.preferNotToSay" },
] as const;

const AGE_RANGES = [
  { value: "18-24", labelKey: "common:demographics.ageRange.18-24" },
  { value: "25-34", labelKey: "common:demographics.ageRange.25-34" },
  { value: "35-44", labelKey: "common:demographics.ageRange.35-44" },
  { value: "45-54", labelKey: "common:demographics.ageRange.45-54" },
  { value: "55-64", labelKey: "common:demographics.ageRange.55-64" },
  { value: "65+", labelKey: "common:demographics.ageRange.65+" },
] as const;

const MARITAL_STATUSES = [
  { value: "single", labelKey: "common:demographics.maritalStatus.single" },
  { value: "married", labelKey: "common:demographics.maritalStatus.married" },
  { value: "divorced", labelKey: "common:demographics.maritalStatus.divorced" },
  { value: "widowed", labelKey: "common:demographics.maritalStatus.widowed" },
  { value: "domestic-partnership", labelKey: "common:demographics.maritalStatus.domesticPartnership" },
] as const;

const INCOME_RANGES = [
  { value: "under-25k", labelKey: "common:demographics.incomeRange.under25k" },
  { value: "25k-50k", labelKey: "common:demographics.incomeRange.25k50k" },
  { value: "50k-75k", labelKey: "common:demographics.incomeRange.50k75k" },
  { value: "75k-100k", labelKey: "common:demographics.incomeRange.75k100k" },
  { value: "100k-150k", labelKey: "common:demographics.incomeRange.100k150k" },
  { value: "150k-plus", labelKey: "common:demographics.incomeRange.150kPlus" },
] as const;

const EMPLOYMENT_STATUSES = [
  { value: "full-time", labelKey: "common:demographics.employment.fullTime" },
  { value: "part-time", labelKey: "common:demographics.employment.partTime" },
  { value: "self-employed", labelKey: "common:demographics.employment.selfEmployed" },
  { value: "unemployed", labelKey: "common:demographics.employment.unemployed" },
  { value: "retired", labelKey: "common:demographics.employment.retired" },
  { value: "student", labelKey: "common:demographics.employment.student" },
] as const;

const DEPENDENTS_OPTIONS = [
  { value: "0", labelKey: "common:demographics.dependents.none" },
  { value: "1", labelKey: "common:demographics.dependents.1" },
  { value: "2", labelKey: "common:demographics.dependents.2" },
  { value: "3", labelKey: "common:demographics.dependents.3" },
  { value: "4-plus", labelKey: "common:demographics.dependents.fourPlus" },
] as const;

const EDUCATION_LEVELS = [
  { value: "high-school", labelKey: "common:demographics.education.highSchool" },
  { value: "some-college", labelKey: "common:demographics.education.someCollege" },
  { value: "bachelors", labelKey: "common:demographics.education.bachelors" },
  { value: "masters", labelKey: "common:demographics.education.masters" },
  { value: "doctorate", labelKey: "common:demographics.education.doctorate" },
  { value: "trade-school", labelKey: "common:demographics.education.tradeSchool" },
] as const;

const HOME_OWNERSHIP_OPTIONS = [
  { value: "own-outright", labelKey: "common:demographics.homeOwnership.ownOutright" },
  { value: "own-mortgage", labelKey: "common:demographics.homeOwnership.ownMortgage" },
  { value: "rent", labelKey: "common:demographics.homeOwnership.rent" },
  { value: "live-with-family", labelKey: "common:demographics.homeOwnership.liveWithFamily" },
] as const;

const DEBT_TYPES = [
  { value: "credit-cards", labelKey: "common:demographics.primaryDebtType.creditCards" },
  { value: "student-loans", labelKey: "common:demographics.primaryDebtType.studentLoans" },
  { value: "medical", labelKey: "common:demographics.primaryDebtType.medical" },
  { value: "personal-loans", labelKey: "common:demographics.primaryDebtType.personalLoans" },
  { value: "auto-loans", labelKey: "common:demographics.primaryDebtType.autoLoans" },
  { value: "mixed", labelKey: "common:demographics.primaryDebtType.mixed" },
] as const;

function formatTermsAcceptedAt(iso: string | null | undefined): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  const locale = i18n.language === "cs" ? "cs-CZ" : "en-US";
  return d.toLocaleDateString(locale, {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function applyProfileToForm(profile: UserProfileOut) {
  return {
    gender: profile.gender ?? "",
    ageRange: profile.ageRange ?? "",
    maritalStatus: profile.maritalStatus ?? "",
    incomeRange: profile.incomeRange ?? "",
    employmentStatus: profile.employmentStatus ?? "",
    dependents: profile.dependents ?? "",
    educationLevel: profile.educationLevel ?? "",
    homeOwnership: profile.homeOwnership ?? "",
    primaryDebtType: profile.primaryDebtType ?? "",
    euDataConsent: profile.euDataConsent ?? false,
  };
}

const Profile = () => {
  const { t } = useTranslation(["settings", "common"]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [profileData, setProfileData] = useState<UserProfileOut | null>(null);

  const [gender, setGender] = useState("");
  const [ageRange, setAgeRange] = useState("");
  const [maritalStatus, setMaritalStatus] = useState("");
  const [incomeRange, setIncomeRange] = useState("");
  const [employmentStatus, setEmploymentStatus] = useState("");
  const [dependents, setDependents] = useState("");
  const [educationLevel, setEducationLevel] = useState("");
  const [homeOwnership, setHomeOwnership] = useState("");
  const [primaryDebtType, setPrimaryDebtType] = useState("");
  const [euDataConsent, setEuDataConsent] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError(null);

    apiService
      .getUserProfile()
      .then((profile) => {
        if (cancelled) return;
        setProfileData(profile);
        const form = applyProfileToForm(profile);
        setGender(form.gender);
        setAgeRange(form.ageRange);
        setMaritalStatus(form.maritalStatus);
        setIncomeRange(form.incomeRange);
        setEmploymentStatus(form.employmentStatus);
        setDependents(form.dependents);
        setEducationLevel(form.educationLevel);
        setHomeOwnership(form.homeOwnership);
        setPrimaryDebtType(form.primaryDebtType);
        setEuDataConsent(form.euDataConsent);
      })
      .catch((error) => {
        if (cancelled) return;
        const message =
          error instanceof ApiHttpError ? error.message : t("profile.loadProfileError");
        setLoadError(message);
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleSave = async () => {
    if (saving || !profileData) return;
    setSaving(true);
    try {
      const updated = await apiService.updateUserProfile({
        gender: gender || undefined,
        ageRange: ageRange || undefined,
        maritalStatus: maritalStatus || undefined,
        incomeRange: incomeRange || undefined,
        employmentStatus: employmentStatus || undefined,
        dependents: dependents || undefined,
        educationLevel: educationLevel || undefined,
        homeOwnership: homeOwnership || undefined,
        primaryDebtType: primaryDebtType || undefined,
        euDataConsent: profileData.requiresEuDataConsent ? euDataConsent : undefined,
      });
      setProfileData(updated);
      toast.success(t("profile.saveProfileSuccess"));
    } catch (error) {
      const message =
        error instanceof ApiHttpError ? error.message : t("profile.saveProfileError");
      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  const termsAcceptedLabel = formatTermsAcceptedAt(profileData?.termsAcceptedAt);
  const termsAccepted = Boolean(profileData?.termsAcceptedAt);

  return (
    <SettingsLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t("profile.title")}</h1>
          <p className="text-muted-foreground mt-1">{t("profile.subtitle")}</p>
        </div>

        {loading && (
          <div className="flex items-center gap-2 text-muted-foreground py-12 justify-center">
            <Loader2 className="h-5 w-5 animate-spin" />
            {t("profile.loading")}
          </div>
        )}

        {!loading && loadError && (
          <Card className="border-destructive/30 bg-destructive/5">
            <CardContent className="p-6 text-destructive">{loadError}</CardContent>
          </Card>
        )}

        {!loading && !loadError && profileData && (
          <>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Globe className="h-5 w-5 text-primary" />
                  {t("profile.locationCurrency")}
                </CardTitle>
              </CardHeader>
              <CardContent className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="flex items-center gap-2 text-sm font-medium">
                    <Globe className="h-4 w-4 text-muted-foreground" />
                    {t("profile.countryLabel")}
                  </Label>
                  <Input
                    readOnly
                    disabled
                    value={profileData.country?.name ?? "—"}
                    className="bg-muted/50"
                  />
                  <p className="text-xs text-muted-foreground">{t("profile.countryReadonlyNote")}</p>
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2 text-sm font-medium">
                    <Wallet className="h-4 w-4 text-muted-foreground" />
                    {t("profile.currencyLabel")}
                  </Label>
                  <Input
                    readOnly
                    disabled
                    value={
                      profileData.currency
                        ? `${profileData.currency.displaySymbol} ${profileData.currency.name}`
                        : "—"
                    }
                    className="bg-muted/50"
                  />
                  <p className="text-xs text-muted-foreground">{t("profile.countryReadonlyNote")}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">{t("profile.termsPrivacy")}</CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  className={cn(
                    "flex items-start gap-3 p-3 rounded-lg border-2 border-primary/30 bg-primary/5",
                  )}
                >
                  <Checkbox checked={termsAccepted} disabled className="mt-0.5" />
                  <div className="flex-1">
                    <Label className="text-sm font-medium">{t("profile.termsAccepted")}</Label>
                    {termsAcceptedLabel ? (
                      <p className="text-xs text-muted-foreground mt-1">
                        {t("profile.acceptedOn", { date: termsAcceptedLabel })}
                      </p>
                    ) : (
                      <p className="text-xs text-muted-foreground mt-1">{t("profile.acceptanceNotRecorded")}</p>
                    )}
                  </div>
                  {termsAccepted && (
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">{t("profile.personalInformation")}</CardTitle>
                <p className="text-sm text-muted-foreground">{t("profile.personalInfoSubtitle")}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="space-y-1.5">
                    <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <Users className="h-3 w-3" />
                      {t("profile.fields.gender")}
                    </Label>
                    <Select value={gender || undefined} onValueChange={setGender}>
                      <SelectTrigger className="h-10 text-sm">
                        <SelectValue placeholder={t("profile.selectPlaceholder")} />
                      </SelectTrigger>
                      <SelectContent>
                        {GENDERS.map((g) => (
                          <SelectItem key={g.value} value={g.value}>
                            {t(g.labelKey)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {t("profile.fields.ageRange")}
                    </Label>
                    <Select value={ageRange || undefined} onValueChange={setAgeRange}>
                      <SelectTrigger className="h-10 text-sm">
                        <SelectValue placeholder={t("profile.selectPlaceholder")} />
                      </SelectTrigger>
                      <SelectContent>
                        {AGE_RANGES.map((a) => (
                          <SelectItem key={a.value} value={a.value}>
                            {t(a.labelKey)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <Heart className="h-3 w-3" />
                      {t("profile.fields.maritalStatus")}
                    </Label>
                    <Select value={maritalStatus || undefined} onValueChange={setMaritalStatus}>
                      <SelectTrigger className="h-10 text-sm">
                        <SelectValue placeholder={t("profile.selectPlaceholder")} />
                      </SelectTrigger>
                      <SelectContent>
                        {MARITAL_STATUSES.map((m) => (
                          <SelectItem key={m.value} value={m.value}>
                            {t(m.labelKey)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <Briefcase className="h-3 w-3" />
                      {t("profile.fields.employment")}
                    </Label>
                    <Select value={employmentStatus || undefined} onValueChange={setEmploymentStatus}>
                      <SelectTrigger className="h-10 text-sm">
                        <SelectValue placeholder={t("profile.selectPlaceholder")} />
                      </SelectTrigger>
                      <SelectContent>
                        {EMPLOYMENT_STATUSES.map((e) => (
                          <SelectItem key={e.value} value={e.value}>
                            {t(e.labelKey)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <DollarSign className="h-3 w-3" />
                      {t("profile.fields.incomeRange")}
                    </Label>
                    <Select value={incomeRange || undefined} onValueChange={setIncomeRange}>
                      <SelectTrigger className="h-10 text-sm">
                        <SelectValue placeholder={t("profile.selectPlaceholder")} />
                      </SelectTrigger>
                      <SelectContent>
                        {INCOME_RANGES.map((i) => (
                          <SelectItem key={i.value} value={i.value}>
                            {t(i.labelKey)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <GraduationCap className="h-3 w-3" />
                      {t("profile.fields.education")}
                    </Label>
                    <Select value={educationLevel || undefined} onValueChange={setEducationLevel}>
                      <SelectTrigger className="h-10 text-sm">
                        <SelectValue placeholder={t("profile.selectPlaceholder")} />
                      </SelectTrigger>
                      <SelectContent>
                        {EDUCATION_LEVELS.map((e) => (
                          <SelectItem key={e.value} value={e.value}>
                            {t(e.labelKey)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <Home className="h-3 w-3" />
                      {t("profile.fields.home")}
                    </Label>
                    <Select value={homeOwnership || undefined} onValueChange={setHomeOwnership}>
                      <SelectTrigger className="h-10 text-sm">
                        <SelectValue placeholder={t("profile.selectPlaceholder")} />
                      </SelectTrigger>
                      <SelectContent>
                        {HOME_OWNERSHIP_OPTIONS.map((h) => (
                          <SelectItem key={h.value} value={h.value}>
                            {t(h.labelKey)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <Baby className="h-3 w-3" />
                      {t("profile.fields.dependents")}
                    </Label>
                    <Select value={dependents || undefined} onValueChange={setDependents}>
                      <SelectTrigger className="h-10 text-sm">
                        <SelectValue placeholder={t("profile.selectPlaceholder")} />
                      </SelectTrigger>
                      <SelectContent>
                        {DEPENDENTS_OPTIONS.map((d) => (
                          <SelectItem key={d.value} value={d.value}>
                            {t(d.labelKey)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <CreditCard className="h-3 w-3" />
                    {t("profile.fields.primaryDebtType")}
                  </Label>
                  <Select value={primaryDebtType || undefined} onValueChange={setPrimaryDebtType}>
                    <SelectTrigger className="h-10 text-sm">
                      <SelectValue placeholder={t("profile.primaryDebtPlaceholder")} />
                    </SelectTrigger>
                    <SelectContent>
                      {DEBT_TYPES.map((d) => (
                        <SelectItem key={d.value} value={d.value}>
                          {t(d.labelKey)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {profileData.requiresEuDataConsent && (
              <Card className="border-primary/20 bg-gradient-to-br from-primary/5 via-emerald-500/5 to-primary/10">
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-emerald-500 shadow-md shrink-0">
                      <Gift className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg flex items-center gap-2">
                        {t("profile.dataSharing.title")}
                        <Sparkles className="h-4 w-4 text-amber-500" />
                      </CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">{t("profile.dataSharing.subtitle")}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-start justify-between gap-4 p-4 rounded-lg border border-border bg-background/80">
                    <div className="space-y-1">
                      <Label htmlFor="eu-data-consent" className="text-sm font-medium">
                        {t("profile.dataSharing.consentLabel")}
                      </Label>
                      <p className="text-xs text-muted-foreground leading-relaxed max-w-xl">
                        {t("profile.dataSharing.consentDescription")}
                      </p>
                      {euDataConsent && (
                        <div className="flex flex-wrap gap-2 pt-2">
                          <span className="inline-flex items-center gap-1 text-xs text-primary font-medium bg-primary/10 px-2 py-0.5 rounded-full">
                            <TrendingUp className="h-3 w-3" />
                            {t("profile.dataSharing.chipInsights")}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs text-primary font-medium bg-primary/10 px-2 py-0.5 rounded-full">
                            <Users className="h-3 w-3" />
                            {t("profile.dataSharing.chipCommunity")}
                          </span>
                        </div>
                      )}
                    </div>
                    <Switch
                      id="eu-data-consent"
                      checked={euDataConsent}
                      onCheckedChange={setEuDataConsent}
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="flex justify-end">
              <Button onClick={handleSave} disabled={saving} className="gap-2">
                {saving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {t("profile.saving")}
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    {t("profile.saveChanges")}
                  </>
                )}
              </Button>
            </div>
          </>
        )}
      </div>
    </SettingsLayout>
  );
};

export default Profile;
