import { useSearchParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import owinoLogo from "@/assets/owino-logo.png";

const AuthError = () => {
  const { t } = useTranslation(["auth", "common"]);
  const [searchParams] = useSearchParams();
  const messageParam = searchParams.get("message");
  const message = messageParam || t("auth:errorPage.defaultMessage");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <img src={owinoLogo} alt={t("common:header.logoAlt")} className="h-12" />
          </div>
          <div className="flex justify-center">
            <AlertCircle className="h-12 w-12 text-red-500" />
          </div>
          <CardTitle className="text-2xl">{t("auth:errorPage.title")}</CardTitle>
          <CardDescription className="text-base">{t("auth:errorPage.description")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-red-800">{message}</p>
          </div>
          <div className="flex flex-col gap-2">
            <Button asChild className="w-full">
              <Link to="/auth">{t("auth:errorPage.tryAgain")}</Link>
            </Button>
            <Button variant="outline" asChild className="w-full">
              <Link to="/">{t("auth:errorPage.goToHome")}</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AuthError;
