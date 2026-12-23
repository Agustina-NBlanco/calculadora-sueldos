import type { CurrencyCode } from "@/types/calculator";

export function formatMoney(amountCents: number, currency: CurrencyCode = "ARS",): string {
    return new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(amountCents / 100);
}
