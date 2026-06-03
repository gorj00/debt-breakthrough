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

const GENDERS = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
  { value: "prefer-not-to-say", label: "Prefer not to say" },
];

const AGE_RANGES = [
  { value: "18-24", label: "18-24" },
  { value: "25-34", label: "25-34" },
  { value: "35-44", label: "35-44" },
  { value: "45-54", label: "45-54" },
  { value: "55-64", label: "55-64" },
  { value: "65+", label: "65+" },
];

const MARITAL_STATUSES = [
  { value: "single", label: "Single" },
  { value: "married", label: "Married" },
  { value: "divorced", label: "Divorced" },
  { value: "widowed", label: "Widowed" },
  { value: "domestic-partnership", label: "Domestic Partnership" },
];

const INCOME_RANGES = [
  { value: "under-25k", label: "Under $25,000" },
  { value: "25k-50k", label: "$25,000 - $50,000" },
  { value: "50k-75k", label: "$50,000 - $75,000" },
  { value: "75k-100k", label: "$75,000 - $100,000" },
  { value: "100k-150k", label: "$100,000 - $150,000" },
  { value: "150k-plus", label: "$150,000+" },
];

const EMPLOYMENT_STATUSES = [
  { value: "full-time", label: "Full-time employed" },
  { value: "part-time", label: "Part-time employed" },
  { value: "self-employed", label: "Self-employed" },
  { value: "unemployed", label: "Unemployed" },
  { value: "retired", label: "Retired" },
  { value: "student", label: "Student" },
];

const DEPENDENTS_OPTIONS = [
  { value: "0", label: "None" },
  { value: "1", label: "1" },
  { value: "2", label: "2" },
  { value: "3", label: "3" },
  { value: "4-plus", label: "4 or more" },
];

const EDUCATION_LEVELS = [
  { value: "high-school", label: "High School" },
  { value: "some-college", label: "Some College" },
  { value: "bachelors", label: "Bachelor's Degree" },
  { value: "masters", label: "Master's Degree" },
  { value: "doctorate", label: "Doctorate" },
  { value: "trade-school", label: "Trade/Vocational" },
];

const HOME_OWNERSHIP_OPTIONS = [
  { value: "own-outright", label: "Own (no mortgage)" },
  { value: "own-mortgage", label: "Own (with mortgage)" },
  { value: "rent", label: "Rent" },
  { value: "live-with-family", label: "Live with family" },
];

const DEBT_TYPES = [
  { value: "credit-cards", label: "Credit Cards" },
  { value: "student-loans", label: "Student Loans" },
  { value: "medical", label: "Medical Debt" },
  { value: "personal-loans", label: "Personal Loans" },
  { value: "auto-loans", label: "Auto Loans" },
  { value: "mixed", label: "Mixed/Multiple Types" },
];

function formatTermsAcceptedAt(iso: string | null | undefined): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-US", {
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
          error instanceof ApiHttpError ? error.message : "Failed to load profile";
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
      toast.success("Profile updated");
    } catch (error) {
      const message =
        error instanceof ApiHttpError ? error.message : "Failed to save profile";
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
          <h1 className="text-2xl font-bold text-foreground">Profile</h1>
          <p className="text-muted-foreground mt-1">
            Manage your personal information and preferences
          </p>
        </div>

        {loading && (
          <div className="flex items-center gap-2 text-muted-foreground py-12 justify-center">
            <Loader2 className="h-5 w-5 animate-spin" />
            Loading profile…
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
                  Location & Currency
                </CardTitle>
              </CardHeader>
              <CardContent className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="flex items-center gap-2 text-sm font-medium">
                    <Globe className="h-4 w-4 text-muted-foreground" />
                    Country of Residence
                  </Label>
                  <Input
                    readOnly
                    disabled
                    value={profileData.country?.name ?? "—"}
                    className="bg-muted/50"
                  />
                  <p className="text-xs text-muted-foreground">
                    Set during onboarding and cannot be changed here.
                  </p>
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2 text-sm font-medium">
                    <Wallet className="h-4 w-4 text-muted-foreground" />
                    Main Currency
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
                  <p className="text-xs text-muted-foreground">
                    Set during onboarding and cannot be changed here.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Terms & Privacy</CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  className={cn(
                    "flex items-start gap-3 p-3 rounded-lg border-2 border-primary/30 bg-primary/5",
                  )}
                >
                  <Checkbox checked={termsAccepted} disabled className="mt-0.5" />
                  <div className="flex-1">
                    <Label className="text-sm font-medium">
                      I agree to the Terms of Service and Privacy Policy
                    </Label>
                    {termsAcceptedLabel ? (
                      <p className="text-xs text-muted-foreground mt-1">
                        Accepted on {termsAcceptedLabel}
                      </p>
                    ) : (
                      <p className="text-xs text-muted-foreground mt-1">
                        Acceptance date not recorded
                      </p>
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
                <CardTitle className="text-lg">Personal Information</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Optional details used to personalize your experience
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="space-y-1.5">
                    <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <Users className="h-3 w-3" />
                      Gender
                    </Label>
                    <Select value={gender || undefined} onValueChange={setGender}>
                      <SelectTrigger className="h-10 text-sm">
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

                  <div className="space-y-1.5">
                    <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      Age Range
                    </Label>
                    <Select value={ageRange || undefined} onValueChange={setAgeRange}>
                      <SelectTrigger className="h-10 text-sm">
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

                  <div className="space-y-1.5">
                    <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <Heart className="h-3 w-3" />
                      Marital Status
                    </Label>
                    <Select value={maritalStatus || undefined} onValueChange={setMaritalStatus}>
                      <SelectTrigger className="h-10 text-sm">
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

                  <div className="space-y-1.5">
                    <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <Briefcase className="h-3 w-3" />
                      Employment
                    </Label>
                    <Select value={employmentStatus || undefined} onValueChange={setEmploymentStatus}>
                      <SelectTrigger className="h-10 text-sm">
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

                  <div className="space-y-1.5">
                    <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <DollarSign className="h-3 w-3" />
                      Income Range
                    </Label>
                    <Select value={incomeRange || undefined} onValueChange={setIncomeRange}>
                      <SelectTrigger className="h-10 text-sm">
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

                  <div className="space-y-1.5">
                    <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <GraduationCap className="h-3 w-3" />
                      Education
                    </Label>
                    <Select value={educationLevel || undefined} onValueChange={setEducationLevel}>
                      <SelectTrigger className="h-10 text-sm">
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

                  <div className="space-y-1.5">
                    <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <Home className="h-3 w-3" />
                      Home
                    </Label>
                    <Select value={homeOwnership || undefined} onValueChange={setHomeOwnership}>
                      <SelectTrigger className="h-10 text-sm">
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

                  <div className="space-y-1.5">
                    <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <Baby className="h-3 w-3" />
                      Dependents
                    </Label>
                    <Select value={dependents || undefined} onValueChange={setDependents}>
                      <SelectTrigger className="h-10 text-sm">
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

                <div className="space-y-1.5">
                  <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <CreditCard className="h-3 w-3" />
                    Primary Debt Type
                  </Label>
                  <Select value={primaryDebtType || undefined} onValueChange={setPrimaryDebtType}>
                    <SelectTrigger className="h-10 text-sm">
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
                        Data Sharing Preferences
                        <Sparkles className="h-4 w-4 text-amber-500" />
                      </CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        Optional opt-in for anonymized insights to improve Owino.
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-start justify-between gap-4 p-4 rounded-lg border border-border bg-background/80">
                    <div className="space-y-1">
                      <Label htmlFor="eu-data-consent" className="text-sm font-medium">
                        Contribute to Better Financial Tools
                      </Label>
                      <p className="text-xs text-muted-foreground leading-relaxed max-w-xl">
                        Share anonymized insights to help us build smarter features. Your personal
                        data stays private—always.
                      </p>
                      {euDataConsent && (
                        <div className="flex flex-wrap gap-2 pt-2">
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
                    Saving…
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    Save Changes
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
