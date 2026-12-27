import type { CurrencyCode } from "@/types/calculator";
import { formatMoney } from "@/utils/currency";

interface FinalAmountProps {
    amountCents: number;
    currency: CurrencyCode;
    isPartial: boolean;
}

export default function FinalAmount({ amountCents, currency, isPartial, }: FinalAmountProps) {
    return (
        <div className="mt-auto border-t border-white/10 pt-4">
            <div className="flex items-center justify-between gap-4">
                <span className="text-base font-bold text-white">
                    {isPartial
                        ? "Total parcial a cobrar"
                        : "Total a cobrar"}
                </span>

                <span className="text-xl font-bold text-violet-400">
                    {formatMoney(amountCents, currency)}
                </span>
            </div>
        </div>
    );
}
