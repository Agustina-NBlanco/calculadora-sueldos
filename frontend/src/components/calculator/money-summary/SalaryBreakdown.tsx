import type { SalarySummaryResult } from "@/utils/calculation";
import type { CurrencyCode } from "@/types/calculator";
import { formatMoney } from "@/utils/currency";

interface SalaryBreakdownProps {
    salary: SalarySummaryResult;
    missingRates: string[];
    currency: CurrencyCode;
}

function formatAmountOrMissing(
    amountCents: number,
    rateName: string,
    missingRates: string[],
    currency: CurrencyCode
): string {
    if (missingRates.includes(rateName)) {
        return "-";
    }

    return formatMoney(amountCents, currency);
}

export default function SalaryBreakdown({ salary, missingRates, currency }: SalaryBreakdownProps) {
    const hasMissingRates = missingRates.length > 0;

    return (
        <>
            <div className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-medium text-zinc-300">
                        Horas normales
                    </span>

                    <span className="text-base font-semibold text-white">
                        {formatAmountOrMissing(
                            salary.normalAmountCents,
                            "hora normal",
                            missingRates,
                            currency
                        )}
                    </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-medium text-zinc-300">
                        Horas domingo
                    </span>

                    <span className="text-base font-semibold text-white">
                        {formatAmountOrMissing(
                            salary.sundayAmountCents,
                            "hora domingo",
                            missingRates,
                            currency
                        )}
                    </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-medium text-zinc-300">
                        Horas feriado
                    </span>

                    <span className="text-base font-semibold text-white">
                        {formatAmountOrMissing(
                            salary.holidayAmountCents,
                            "hora feriado",
                            missingRates,
                            currency
                        )}
                    </span>
                </div>
            </div>

            <div className="mt-4 border-t border-white/10 pt-4">
                <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-semibold text-zinc-300">
                        Total bruto{hasMissingRates ? " (parcial)" : ""}
                    </span>

                    <span className="text-base font-bold text-white">
                        {formatMoney(salary.grossAmountCents, currency)}
                    </span>
                </div>
            </div>
        </>
    );
}
