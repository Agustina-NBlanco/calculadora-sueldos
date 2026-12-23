import { CalendarDays, ChevronRight } from "lucide-react"
import Link from "next/link"

import Card from "@/components/ui/Card"
import type { SavedCalculation } from "@/features/calculations/types/calculation"
import { formatMoney } from "@/utils/currency"
import { MONTH_NAMES } from "@/constants/calendar"

interface CalculationCardProps {
    calculation: SavedCalculation
}

export default function CalculationCard({ calculation }: CalculationCardProps) {
    const formattedDate = new Intl.DateTimeFormat("es-AR", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    }).format(new Date(calculation.createdAt))

    return (
        <Card className="transition hover:border-violet-500/30">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                {/* Información del cálculo */}
                <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                        <CalendarDays size={20} />
                    </div>

                    <div className="min-w-0">
                        <h2 className="truncate text-base font-semibold text-white">
                            {calculation.name}
                        </h2>

                        <p className="mt-1 text-sm font-medium text-zinc-300">
                            {MONTH_NAMES[calculation.month]} {calculation.year}
                            {" · "}
                            {calculation.currency}
                        </p>

                        <p className="mt-1 text-xs text-zinc-400">
                            Creado el {formattedDate}
                        </p>
                    </div>
                </div>

                {/* Importe y navegación */}
                <div className="flex items-center justify-between gap-4 border-t border-white/5 pt-3 sm:border-0 sm:pt-0">
                    <div className="min-w-0 sm:text-right">
                        <p className="text-xs text-zinc-400">
                            Total a cobrar
                        </p>

                        <p className="mt-1 break-words text-lg font-bold text-violet-400 sm:text-xl">
                            {formatMoney(
                                calculation.finalAmountCents,
                                calculation.currency
                            )}
                        </p>
                    </div>

                    <Link
                        href={`/calculations/${calculation.id}`}
                        aria-label={`Ver cálculo: ${calculation.name}`}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 text-zinc-400 transition hover:border-violet-500/40 hover:text-white"
                    >
                        <ChevronRight size={20} />
                    </Link>
                </div>
            </div>
        </Card>
    )
}