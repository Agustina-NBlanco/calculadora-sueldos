import { Clock3 } from "lucide-react"
import Card from "@/components/ui/Card"
import CardHeader from "@/components/ui/CardHeader"
import type { CalculationPeriod, WorkDay } from "@/types/calculator"
import { calculateHours } from "@/utils/calculation"

interface HoursSummaryProps {
    workDays: Record<string, WorkDay>
    period: CalculationPeriod
}

function formatMinutes(totalMinutes: number): string {
    const hours = Math.floor(totalMinutes / 60)
    const minutes = totalMinutes % 60

    return `${hours} h ${String(minutes).padStart(2, "0")} min`
}

export default function HoursSummary({ workDays, period }: HoursSummaryProps) {
    const summary = calculateHours(workDays, period)

    const items = [
        {
            label: "Total trabajado",
            minutes: summary.totalMinutes,
        },
        {
            label: "Horas normales",
            minutes: summary.normalMinutes,
        },
        {
            label: "Horas domingo",
            minutes: summary.sundayMinutes,
        },
        {
            label: "Horas feriado",
            minutes: summary.holidayMinutes,
        },
    ]

    return (
        <Card>
            <CardHeader
                icon={<Clock3 size={19} />}
                title="Resumen de horas"
                description="Detalle de las horas trabajadas durante el período."
            />

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {items.map((item) => (
                    <div
                        key={item.label}
                        className="rounded-lg border border-white/10 bg-[#080d18] p-4"
                    >
                        <p className="text-sm font-medium text-zinc-300">
                            {item.label}
                        </p>

                        <p className="mt-2 text-xl font-bold text-white">
                            {formatMinutes(item.minutes)}
                        </p>
                    </div>
                ))}
            </div>
        </Card>
    )
}
