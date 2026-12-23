import { CircleDollarSign } from "lucide-react"
import Card from "@/components/ui/Card"
import CardHeader from "@/components/ui/CardHeader"
import { DiscountSummaryResult, SalarySummaryResult, } from "@/utils/calculation"
import type { CurrencyCode } from "@/types/calculator"
import { formatMoney } from "@/utils/currency"

interface MoneySummaryProps {
    salary: SalarySummaryResult
    discountSummary: DiscountSummaryResult
    missingRates: string[]
    currency: CurrencyCode
}

function formatAmountOrMissing(
    amountCents: number,
    rateName: string,
    missingRates: string[],
    currency: CurrencyCode
): string {
    if (missingRates.includes(rateName)) {
        return "-"
    }

    return formatMoney(amountCents, currency)
}

export default function MoneySummary({ salary, discountSummary, missingRates, currency }: MoneySummaryProps) {
    const hasMissingRates = missingRates.length > 0

    return (
        <Card className="flex min-h-0 flex-1 flex-col overflow-hidden">
            <CardHeader
                icon={<CircleDollarSign size={19} />}
                title="Resumen"
                description="Detalle del cálculo y total a cobrar."
            />

            {hasMissingRates && (
                <div
                    role="status"
                    className="mb-4 rounded-lg border border-amber-500/20 bg-amber-500/5 p-3"
                >
                    <p className="text-sm font-semibold text-amber-300">
                        Resultado parcial
                    </p>

                    <p className="mt-1 text-sm leading-6 text-zinc-300">
                        Faltan las tarifas de {missingRates.join(", ")}.
                        El total a cobrar todavía no es definitivo.
                    </p>
                </div>
            )}

            <div className="flex min-h-0 flex-1 flex-col">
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

                <div className="mt-auto border-t border-white/10 pt-4">
                    <div className="flex items-center justify-between gap-4">
                        <span className="text-base font-bold text-white">
                            {hasMissingRates
                                ? "Total parcial a cobrar"
                                : "Total a cobrar"}
                        </span>

                        <span className="text-xl font-bold text-violet-400">
                            {formatMoney(discountSummary.finalAmountCents, currency)}
                        </span>
                    </div>
                </div>
            </div>
        </Card>
    )
}
