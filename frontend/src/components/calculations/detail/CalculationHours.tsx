import { Clock3 } from "lucide-react";

import Card from "@/components/ui/Card";
import CardHeader from "@/components/ui/CardHeader";
import type { SavedCalculation } from "@/features/calculations/types/calculation";

interface CalculationHoursProps {
    calculation: SavedCalculation;
}

function formatMinutes(totalMinutes: number): string {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    return `${hours} h ${minutes.toString().padStart(2, "0")} min`;
}

export default function CalculationHours({
    calculation,
}: CalculationHoursProps) {
    const items = [
        {
            label: "Horas normales",
            value: calculation.hours.normalMinutes,
        },
        {
            label: "Horas domingo",
            value: calculation.hours.sundayMinutes,
        },
        {
            label: "Horas feriado",
            value: calculation.hours.holidayMinutes,
        },
        {
            label: "Domingo y feriado",
            value: calculation.hours.sundayHolidayMinutes,
        },
    ];

    return (
        <Card>
            <CardHeader
                icon={<Clock3 size={19} />}
                title="Resumen de horas"
                description="Distribución de las horas registradas."
            />

            <div className="space-y-4">
                {items.map((item) => (
                    <div
                        key={item.label}
                        className="flex items-center justify-between gap-4"
                    >
                        <span className="text-sm font-medium text-zinc-300">
                            {item.label}
                        </span>

                        <span className="text-base font-semibold text-white">
                            {formatMinutes(item.value)}
                        </span>
                    </div>
                ))}

                <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                    <span className="text-base font-bold text-white">
                        Total de horas
                    </span>

                    <span className="text-base font-bold text-violet-400">
                        {formatMinutes(calculation.hours.totalMinutes)}
                    </span>
                </div>
            </div>
        </Card>
    );
}