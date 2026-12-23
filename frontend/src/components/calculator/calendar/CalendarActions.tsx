"use client"

import Button from "@/components/ui/Button"
import { Check, X } from "lucide-react"

type SelectionMode = "hours" | "holidays"

interface CalendarActionsProps {
    selectionMode: SelectionMode | null
    selectedDaysCount: number
    onToggleHoursSelection: () => void
    onToggleHolidaySelection: () => void
    onApply: () => void
    onCancelSelection: () => void
}

export default function CalendarActions({
    selectionMode,
    selectedDaysCount,
    onToggleHoursSelection,
    onToggleHolidaySelection,
    onApply,
    onCancelSelection
}: CalendarActionsProps) {
    if (selectionMode === null) {
        return (
            <div className="mt-4 grid grid-cols-2 gap-2 md:flex md:items-center md:justify-end">
                <Button
                    type="button"
                    onClick={onToggleHoursSelection}
                    className="w-full px-2 py-2.5 text-sm font-medium md:w-auto md:px-4"
                >
                    Seleccionar días
                </Button>

                <Button
                    type="button"
                    onClick={onToggleHolidaySelection}
                    className="w-full justify-center px-2 py-2.5 text-sm font-medium md:w-auto md:px-4"
                >
                    Marcar feriados
                </Button>
            </div>
        )
    }

    const isHolidayMode = selectionMode === "holidays"

    return (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-violet-500/20 bg-violet-500/5 p-3">
            <div>
                <p className="text-xs font-semibold text-white">
                    {isHolidayMode ? "Selección de feriados" : "Selección de días"}
                </p>

                <p className="mt-1 text-sm leading-5 text-zinc-300">
                    {selectedDaysCount === 0
                        ? isHolidayMode
                            ? "Seleccioná los días que quieras marcar como feriados."
                            : "Seleccioná los días a los que querés aplicar una jornada."
                        : `${selectedDaysCount} ${selectedDaysCount === 1
                            ? "día seleccionado"
                            : "días seleccionados"
                        }`}
                </p>
            </div>

            <div className="flex items-center gap-2">
                <Button
                    type="button"
                    onClick={onCancelSelection}
                    className="flex items-center gap-2 px-3 py-2"
                >
                    <X size={15} />
                    Cancelar
                </Button>

                <Button
                    type="button"
                    variant="primary"
                    onClick={onApply}
                    disabled={selectedDaysCount === 0}
                    className="flex items-center gap-2 px-3 py-2 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    <Check size={15} />
                    {isHolidayMode ? "Aplicar cambios" : "Aplicar jornada"}
                </Button>
            </div>
        </div>
    );
}