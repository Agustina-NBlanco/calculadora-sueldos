import { Settings2 } from "lucide-react";
import Card from "@/components/ui/Card";
import CardHeader from "@/components/ui/CardHeader";
import type { SavedCalculation } from "@/features/calculations/types/calculation";

interface CalculationSettingsProps {
    calculation: SavedCalculation;
}

export default function CalculationSettings({
    calculation,
}: CalculationSettingsProps) {
    const currency = calculation.currency;

    return (
        <Card>
            <CardHeader
                icon={<Settings2 size={19} />}
                title="Configuración utilizada"
                description="Reglas aplicadas al momento de calcular."
            />

            <div className="space-y-4">
                <div className="grid grid-cols-[1fr_auto] items-center gap-4">
                    <span className="text-sm font-medium text-zinc-300">
                        Moneda
                    </span>

                    <span className="text-base font-semibold text-white">
                        {currency}
                    </span>
                </div>

                <div className="grid grid-cols-[1fr_auto] items-start gap-4">
                    <span className="text-sm font-medium text-zinc-300">
                        Prioridad domingo feriado
                    </span>

                    <span className="max-w-32 text-right text-base font-semibold leading-relaxed text-white">
                        {calculation.holidaySundayRule === "HOLIDAY_PRIORITY"
                            ? "Prioridad feriado"
                            : "Prioridad domingo"}
                    </span>
                </div>
            </div>
        </Card>
    );
}