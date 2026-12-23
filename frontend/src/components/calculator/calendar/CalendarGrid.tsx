
import { WEEK_DAYS } from "@/constants/calendar";
import type { CalendarWeek, WorkDay } from "@/types/calculator";

import CalendarDay from "./CalendarDay";

type SelectionMode = "hours" | "holidays" | null;

interface CalendarGridProps {
    weeks: CalendarWeek[];
    workDays: Record<string, WorkDay>;
    selectedDays: string[];
    selectionMode: SelectionMode;
    onUpdateDay: (
        date: string,
        field: keyof WorkDay,
        value: string | boolean
    ) => void;
    onToggleDaySelection: (date: string) => void;
}

export default function CalendarGrid({
    weeks,
    workDays,
    selectedDays,
    selectionMode,
    onUpdateDay,
    onToggleDaySelection,
}: CalendarGridProps) {
    const days = weeks.flatMap((week) =>
        week.days.filter((day) => day.isCurrentMonth)
    );

    return (
        <>
            {/* Mobile: dos columnas / Tablet: tres columnas */}
            <div className="grid grid-cols-2 gap-2 md:grid-cols-3 xl:hidden">
                {days.map((day) => {
                    const weekdayIndex =
                        (new Date(`${day.date}T12:00:00`).getDay() + 6) % 7;

                    return (
                        <CalendarDay
                            key={day.date}
                            dayNumber={day.dayNumber}
                            date={day.date}
                            weekdayLabel={WEEK_DAYS[weekdayIndex]}
                            isSunday={day.isSunday}
                            workDay={workDays[day.date]}
                            isSelected={selectedDays.includes(day.date)}
                            selectionMode={selectionMode}
                            onUpdate={onUpdateDay}
                            onToggleSelection={onToggleDaySelection}
                        />
                    );
                })}
            </div>

            {/* Desktop: calendario mensual tradicional */}
            <div className="hidden min-w-0 xl:block">
                <div className="mb-2 grid grid-cols-7 gap-2">
                    {WEEK_DAYS.map((day) => (
                        <div
                            key={day}
                            className="py-2 text-center text-sm font-semibold uppercase tracking-wide text-zinc-400"
                        >
                            {day}
                        </div>
                    ))}
                </div>

                <div className="space-y-2">
                    {weeks.map((week, weekIndex) => (
                        <div
                            key={weekIndex}
                            className="grid grid-cols-7 gap-2"
                        >
                            {week.days.map((day, dayIndex) => {
                                if (!day.isCurrentMonth) {
                                    return (
                                        <div
                                            key={`empty-${weekIndex}-${dayIndex}`}
                                            className="min-h-[100px] rounded-xl border border-transparent"
                                        />
                                    );
                                }

                                return (
                                    <CalendarDay
                                        key={day.date}
                                        dayNumber={day.dayNumber}
                                        date={day.date}
                                        isSunday={day.isSunday}
                                        workDay={workDays[day.date]}
                                        isSelected={selectedDays.includes(day.date)}
                                        selectionMode={selectionMode}
                                        onUpdate={onUpdateDay}
                                        onToggleSelection={onToggleDaySelection}
                                    />
                                );
                            })}
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}
