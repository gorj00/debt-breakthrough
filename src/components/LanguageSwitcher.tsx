import { useTranslation } from "react-i18next";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { SUPPORTED_LANGUAGES, type AppLanguage } from "@/i18n/languages";
import { FlagIcon } from "@/components/FlagIcon";
import { cn } from "@/lib/utils";

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const current = SUPPORTED_LANGUAGES.find((l) => l.code === i18n.language) ?? SUPPORTED_LANGUAGES[0];

  const setLanguage = (code: AppLanguage) => {
    void i18n.changeLanguage(code);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="h-9 gap-1.5 px-2 text-muted-foreground hover:text-foreground"
          aria-label={i18n.t("common:header.language")}
        >
          <FlagIcon country={current.flagCountry} className="h-4 w-6" />
          <span className="hidden md:inline text-sm font-medium text-foreground">{current.label}</span>
          <ChevronDown className="h-3.5 w-3.5 opacity-50" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[11rem] p-1">
        {SUPPORTED_LANGUAGES.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            className={cn(
              "flex items-center gap-3 cursor-pointer rounded-md px-2.5 py-2",
              i18n.language === lang.code && "bg-muted",
            )}
            onClick={() => setLanguage(lang.code)}
          >
            <FlagIcon country={lang.flagCountry} className="h-4 w-6" />
            <span className="text-sm font-medium">{lang.label}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default LanguageSwitcher;
