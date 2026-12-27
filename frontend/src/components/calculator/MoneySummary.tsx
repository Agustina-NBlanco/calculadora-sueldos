
import { CircleDollarSign } from "lucide-react";
import Card from "@/components/ui/Card";
import CardHeader from "@/components/ui/CardHeader";
import DiscountsBreakdown from "@/components/calculator/money-summary/DiscountsBreakdown";
import FinalAmount from "@/components/calculator/money-summary/FinalAmount";
import type { DiscountSummaryResult, SalarySummaryResult } from "@/utils/calculation";
import type { CurrencyCode } from "@/types/calculator";
import SalaryBreakdown from "./money-summary/SalaryBreakdown";



interface MoneySummaryProps {
    salary: SalarySummaryResult;
    discountSummary: DiscountSummaryResult;
    missingRates: string[];
    currency: CurrencyCode;
}

export default function MoneySummary({
    salary,
    discountSummary,
    missingRates,
    currency,
}: MoneySummaryProps) {
    const hasMissingRates = missingRates.length > 0;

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
                <SalaryBreakdown
                    salary={salary}
                    missingRates={missingRates}
                    currency={currency}
                />

                <DiscountsBreakdown
                    discountSummary={discountSummary}
                    hasMissingRates={hasMissingRates}
                    currency={currency}
                />

                <FinalAmount
                    amountCents={discountSummary.finalAmountCents}
                    currency={currency}
                    isPartial={hasMissingRates}
                />
            </div>
        </Card>
    );
}
