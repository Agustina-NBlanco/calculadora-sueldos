import { CircleDollarSign } from "lucide-react";
import Card from "@/components/ui/Card";
import CardHeader from "@/components/ui/CardHeader";
import type { SavedCalculation } from "@/features/calculations/types/calculation";
import { formatMoney } from "@/utils/currency";

interface CalculationRatesProps {
    calculation: SavedCalculation;
}

function formatRate(rate: string, currency: SavedCalculation["currency"]): string {
    const normalizedRate = rate.trim().replace(",", ".");

    if (normalizedRate === "") {
        return "-";
    }

    const value = Number(normalizedRate);

    if (!Number.isFinite(value) || value < 0) {
        return "-";
    }

    return formatMoney(Math.round(value * 100), currency);
}

export default function CalculationRates({
    calculation,
}: CalculationRatesProps) {
    const currency = calculation.currency;

    const rates = [
        { label: "Hora normal", value: calculation.rates.normal },
        { label: "Hora domingo", value: calculation.rates.sunday },
        { label: "Hora feriado", value: calculation.rates.holiday },
    ];

    return (
        <Card>
            <CardHeader
                icon={<CircleDollarSign size={19} />}
                title="Tarifas aplicadas"
                description={`Valores por hora en ${currency}.`}
            />

            <div className="space-y-4">
                {rates.map((rate) => (
                    <div
                        key={rate.label}
                        className="flex items-center justify-between gap-4"
                    >
                        <span className="text-sm font-medium text-zinc-300">
                            {rate.label}
                        </span>

                        <span className="text-base font-semibold text-white">
                            {formatRate(rate.value, currency)}
                        </span>
                    </div>
                ))}
            </div>
        </Card>
    );
}