import type { FlagCountry } from "@/components/FlagIcon";

export const SUPPORTED_LANGUAGES = [
  { code: "en", label: "English", flagCountry: "gb" as FlagCountry },
  { code: "cs", label: "Čeština", flagCountry: "cz" as FlagCountry },
] as const;

export type AppLanguage = (typeof SUPPORTED_LANGUAGES)[number]["code"];

export const LANGUAGE_STORAGE_KEY = "owino-language";

export function isAppLanguage(value: string): value is AppLanguage {
  return SUPPORTED_LANGUAGES.some((l) => l.code === value);
}
