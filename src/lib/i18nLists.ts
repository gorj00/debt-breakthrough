import type { TFunction } from "i18next";

/** Read a string array from i18n JSON (e.g. `"benefits": ["a", "b"]`). */
export function tStringList(t: TFunction, key: string): string[] {
  const value = t(key, { returnObjects: true });
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

/** Demo / mock table amounts: $ in EN, Kč suffix in CS. */
export function formatDemoMoney(amount: number, language: string): string {
  if (language.startsWith("cs")) {
    return `${amount.toLocaleString("cs-CZ")} Kč`;
  }
  return `$${amount.toLocaleString()}`;
}
