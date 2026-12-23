import Card from "@/components/ui/Card";
import type { SavedCalculation } from "@/features/calculations/types/calculation";
import { formatMoney } from "@/utils/currency";

interface CalculationAmountsProps {
    calculation: SavedCalculation;
}

export default function CalculationAmounts({ calculation }: CalculationAmountsProps) {
    const currency = calculation.currency;

    return (
        <section className="grid gap-y-3 sm:gap-4 sm:grid-cols-3">
            <Card>
                <p className="text-base text-zinc-400">
                    Total bruto
                </p>

                <p className="mt-2 text-xl font-bold text-white">
                    {formatMoney(calculation.grossAmountCents, currency)}
                </p>
            </Card>

            <Card>
                <p className="text-base text-zinc-400">
                    Total descuentos
                </p>

                <p className="mt-2 text-xl font-bold text-rose-400">
                    -{formatMoney(calculation.totalDiscountsCents, currency)}
                </p>
            </Card>

            {/* En mobile el total ya aparece en la cabecera. */}
            <Card className="hidden sm:block">
                <p className="text-base text-zinc-400">
                    Total a cobrar
                </p>

                <p className="mt-2 text-xl font-bold text-violet-400">
                    {formatMoney(calculation.finalAmountCents, currency)}
                </p>
            </Card>
        </section>
    );
}