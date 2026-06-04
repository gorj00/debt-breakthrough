import type { CurrencyOut } from "./api";
import i18n from "@/i18n";

function symbolGap(symbol: string, position: CurrencyOut["symbolPosition"]): string {
  const s = symbol.trim();
  if (!s) return "";
  if (position === "PREFIX") {
    return /^[A-Za-z]{3,}$/.test(s) ? " " : "";
  }
  return " ";
}

function resolveIntlLocale(locale?: string): string {
  const lng = locale ?? i18n.language;
  return lng === "cs" ? "cs-CZ" : "en-US";
}

export function formatCurrencyAmount(amount: number, currency: CurrencyOut, locale?: string): string {
  const abs = Math.abs(amount);
  const digits = Math.min(Math.max(Math.trunc(currency.decimalPlaces), 0), 20);
  const formatted = new Intl.NumberFormat(resolveIntlLocale(locale), {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
    useGrouping: true,
  }).format(abs);

  const gap = symbolGap(currency.displaySymbol, currency.symbolPosition);
  const sign = amount < 0 ? "-" : "";

  if (currency.symbolPosition === "PREFIX") {
    return `${sign}${currency.displaySymbol}${gap}${formatted}`;
  }
  return `${sign}${formatted}${gap}${currency.displaySymbol}`;
}
