"use client";

import { useMemo } from "react";
import { CalendarDays } from "lucide-react";
import { getCalendarWeeks } from "@/utils/calendar";
import type { CalculationPeriod, WorkDay } from "@/types/calculator";
import Card from "@/components/ui/Card";
import CardHeader from "@/components/ui/CardHeader";
import CalendarActions from "./CalendarActions";
import CalendarGrid from "./CalendarGrid";
import CalendarLegend from "./CalendarLegend";
import useCalendarSelection from "@/features/calculator/hooks/useCalendarSelection";

interface CalendarCardProps {
    period: CalculationPeriod;
    dailyHours: string;
    workDays: Record<string, WorkDay>;
    onWorkDaysChange: (workDays: Record<string, WorkDay>) => void;
}

export default function CalendarCard({ period, dailyHours, workDays, onWorkDaysChange, }: CalendarCardProps) {
    const weeks = useMemo(() => getCalendarWeeks(period.month, period.year), [period.month, period.year]);

    const {
        selectionMode,
        selectedDays,
        updateDay,
        toggleDaySelection,
        toggleHoursSelection,
        toggleHolidaySelection,
        applyHours,
        applyHolidays,
        cancelSelection,
    } = useCalendarSelection({
        dailyHours,
        workDays,
        onWorkDaysChange,
    });

    return (
        <Card className="flex flex-col">
            <CardHeader
                icon={<CalendarDays size={19} />}
                title="Horas trabajadas en el mes"
                description="Registrá las horas y minutos trabajados cada día."
            />

            {/* Acciones: arriba en mobile, abajo en desktop */}
            <div className="order-2 mt-4 md:order-4">
                <CalendarActions
                    selectionMode={selectionMode}
                    selectedDaysCount={selectedDays.length}
                    onToggleHoursSelection={toggleHoursSelection}
                    onToggleHolidaySelection={toggleHolidaySelection}
                    onApply={
                        selectionMode === "holidays"
                            ? applyHolidays
                            : applyHours
                    }
                    onCancelSelection={cancelSelection}
                />
            </div>

            {/* Leyenda */}
            <div className="order-3 mt-4 md:order-2">
                <CalendarLegend />
            </div>

            {/* Calendario */}
            <div className="order-4 md:order-3">
                <CalendarGrid
                    weeks={weeks}
                    workDays={workDays}
                    selectedDays={selectedDays}
                    selectionMode={selectionMode}
                    onUpdateDay={updateDay}
                    onToggleDaySelection={toggleDaySelection}
                />
            </div>
        </Card>
    );
}