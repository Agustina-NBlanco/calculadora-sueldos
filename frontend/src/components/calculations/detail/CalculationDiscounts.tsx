import { Percent } from "lucide-react";

import Card from "@/components/ui/Card";
import CardHeader from "@/components/ui/CardHeader";
import type { SavedCalculation } from "@/features/calculations/types/calculation";
import { formatMoney } from "@/utils/currency";

interface CalculationDiscountsProps {
    calculation: SavedCalculation;
}

export default function CalculationDiscounts({
    calculation,
}: CalculationDiscountsProps) {
    const currency = calculation.currency;

    return (
        <Card>
            <CardHeader
                icon={<Percent size={19} />}
                title="Descuentos"
                description="Detalle de los descuentos aplicados."
            />

            {calculation.discounts.length === 0 ? (
                <p className="text-sm text-zinc-400">
                    No se aplicaron descuentos.
                </p>
            ) : (
                <div className="space-y-3">
                    {calculation.discounts.map((discount) => (
                        <div
                            key={discount.id}
                            className="flex items-center justify-between gap-4"
                        >
                            <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-white">
                                    {discount.name}
                                </p>

                                <p className="mt-1 text-sm text-zinc-400">
                                    {discount.type === "percentage"
                                        ? `${discount.value}%`
                                        : `Importe fijo: ${formatMoney(
                                            Math.round(
                                                Number(discount.value.replace(",", ".")) * 100
                                            ),
                                            currency
                                        )}`}
                                </p>
                            </div>

                            <span className="shrink-0 text-base font-semibold text-rose-400">
                                -{formatMoney(discount.amountCents, currency)}
                            </span>
                        </div>
                    ))}

                    <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-3">
                        <span className="text-base font-bold text-white">
                            Total descuentos
                        </span>

                        <span className="text-base font-bold text-rose-400">
                            -{formatMoney(calculation.totalDiscountsCents, currency)}
                        </span>
                    </div>
                </div>
            )}
        </Card>
    );
}