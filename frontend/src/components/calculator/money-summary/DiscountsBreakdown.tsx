import type { DiscountSummaryResult } from "@/utils/calculation";
import type { CurrencyCode } from "@/types/calculator";
import { formatMoney } from "@/utils/currency";

interface DiscountsBreakdownProps {
    discountSummary: DiscountSummaryResult;
    hasMissingRates: boolean;
    currency: CurrencyCode;
}

export default function DiscountsBreakdown({ discountSummary, hasMissingRates, currency }: DiscountsBreakdownProps) {
    return (
        <div className="mt-4 flex min-h-0 flex-1 flex-col border-t border-white/10 pt-4">
            <p className="mb-3 text-sm font-semibold text-zinc-300">
                Descuentos
            </p>

            {hasMissingRates && (
                <p className="mb-3 text-sm leading-5 text-amber-300">
                    Los descuentos se calculan sobre el importe parcial
                    disponible.
                </p>
            )}

            {discountSummary.appliedDiscounts.length === 0 ? (
                <div className="flex items-center justify-between gap-4">
                    <span className="text-sm text-zinc-300">
                        Sin descuentos
                    </span>

                    <span className="text-sm text-zinc-300">
                        {formatMoney(0, currency)}
                    </span>
                </div>
            ) : (
                <>
                    <div className="max-h-24 space-y-2 overflow-y-auto pr-2 [scrollbar-gutter:stable]">
                        {discountSummary.appliedDiscounts.map((discount) => (
                            <div
                                key={discount.id}
                                className="flex items-center justify-between gap-4"
                            >
                                <span className="min-w-0 truncate text-sm text-zinc-300">
                                    {discount.name}
                                </span>

                                <span className="shrink-0 text-sm font-medium text-zinc-300">
                                    - {formatMoney(discount.amountCents, currency)}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-4 border-t border-white/5 pt-2">
                        <span className="text-sm font-semibold text-zinc-300">
                            Total descuentos
                        </span>

                        <span className="text-sm font-semibold text-white">
                            - {formatMoney(discountSummary.totalDiscountsCents, currency)}
                        </span>
                    </div>
                </>
            )}
        </div>
    );
}
