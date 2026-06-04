import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Mail, Shield } from "lucide-react";
import { SiGoogle, SiFacebook, SiX } from "react-icons/si";
import SettingsLayout from "@/layouts/SettingsLayout";
import { useAuth } from "@/contexts/AuthContext";
import { useTranslation } from "react-i18next";

function getSsoLabel(t: (key: string) => string, ssoType?: string): string {
  switch (ssoType) {
    case "GOOGLE":
      return t("security.ssoGoogle");
    case "FACEBOOK":
      return t("security.ssoFacebook");
    case "X_TWITTER":
      return t("security.ssoX");
    default:
      return t("security.ssoDefault");
  }
}

function SsoIcon({ ssoType }: { ssoType?: string }) {
  const iconClass = "h-5 w-5";
  switch (ssoType) {
    case "GOOGLE":
      return <SiGoogle className={iconClass} />;
    case "FACEBOOK":
      return <SiFacebook className={iconClass} />;
    case "X_TWITTER":
      return <SiX className={iconClass} />;
    default:
      return <Shield className={iconClass} />;
  }
}

const Security = () => {
  const { t } = useTranslation("settings");
  const { user, isLoading } = useAuth();

  return (
    <SettingsLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t("security.title")}</h1>
          <p className="text-muted-foreground mt-1">{t("security.subtitle")}</p>
        </div>

        {isLoading && (
          <div className="flex items-center gap-2 text-muted-foreground py-12 justify-center">
            <Loader2 className="h-5 w-5 animate-spin" />
            {t("security.loadingAccount")}
          </div>
        )}

        {!isLoading && !user && (
          <Card className="border-destructive/30 bg-destructive/5">
            <CardContent className="p-6 text-destructive">{t("security.signInRequired")}</CardContent>
          </Card>
        )}

        {!isLoading && user && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                {t("security.signInDetails")}
              </CardTitle>
              <p className="text-sm text-muted-foreground">{t("security.ssoNote")}</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-sm font-medium">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  {t("security.email")}
                </Label>
                <Input readOnly disabled value={user.email} className="bg-muted/50" />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">{t("security.signInMethod")}</Label>
                <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/30 px-4 py-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-background border border-border">
                    <SsoIcon ssoType={user.ssoType} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{getSsoLabel(t, user.ssoType)}</p>
                    <p className="text-xs text-muted-foreground">{t("security.connectedAccount")}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </SettingsLayout>
  );
};

export default Security;
