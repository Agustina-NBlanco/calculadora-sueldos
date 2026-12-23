
"use client";

import type { WorkDay } from "@/types/calculator";

type SelectionMode = "hours" | "holidays" | null;

interface CalendarDayProps {
    dayNumber: number;
    date: string;
    isSunday: boolean;
    workDay?: WorkDay;
    weekdayLabel?: string;
    isSelected: boolean;
    selectionMode: SelectionMode;
    onUpdate: (
        date: string,
        field: keyof WorkDay,
        value: string | boolean
    ) => void;
    onToggleSelection: (date: string) => void;
}

export default function CalendarDay({
    dayNumber,
    date,
    isSunday,
    workDay,
    weekdayLabel,
    isSelected,
    selectionMode,
    onUpdate,
    onToggleSelection,
}: CalendarDayProps) {
    const data = workDay ?? {
        hours: "",
        minutes: "",
        isHoliday: false,
    };

    const isHoliday = data.isHoliday;
    const isSelectable = selectionMode !== null;

    const handleTimeChange = (
        field: "hours" | "minutes",
        value: string
    ) => {
        const numericValue = value.replace(/\D/g, "");

        if (numericValue === "") {
            onUpdate(date, field, "");
            return;
        }

        const numberValue = Number(numericValue);

        if (field === "hours") {
            if (numberValue > 24) return;

            const currentMinutes = Number(data.minutes) || 0;

            if (numberValue === 24 && currentMinutes > 0) return;
        }

        if (field === "minutes") {
            if (numberValue > 59) return;

            const currentHours = Number(data.hours) || 0;

            if (currentHours === 24 && numberValue > 0) return;
        }

        onUpdate(date, field, numericValue);
    };

    const handleDayClick = () => {
        if (!isSelectable) return;

        onToggleSelection(date);
    };

    const inputClassName = `h-9 min-w-0 flex-1 rounded-md border border-white/10 bg-[#0d1422] px-1 text-center text-sm font-medium text-white outline-none transition placeholder:text-zinc-500 focus:border-violet-500 ${isSelectable ? "pointer-events-none" : ""
        }`;

    return (
        <div
            role={isSelectable ? "button" : undefined}
            tabIndex={isSelectable ? 0 : undefined}
            onClick={handleDayClick}
            onKeyDown={(e) => {
                if (
                    isSelectable &&
                    (e.key === "Enter" || e.key === " ")
                ) {
                    e.preventDefault();
                    handleDayClick();
                }
            }}
            aria-label={
                isSelectable
                    ? isSelected
                        ? `Quitar selección del ${date}`
                        : `Seleccionar ${date}`
                    : `Día ${date}`
            }
            className={`min-h-[76px] min-w-0 rounded-xl border p-1.5 transition md:min-h-[100px] lg:p-2 ${isSelected
                    ? "border-violet-500 bg-violet-500/10"
                    : isHoliday
                        ? "border-amber-400/30 bg-amber-400/5"
                        : isSunday
                            ? "border-violet-500/20 bg-violet-500/5"
                            : "border-white/10 bg-[#080d18]"
                } ${isSelectable
                    ? "cursor-pointer hover:border-violet-500/50"
                    : ""
                }`}
        >
            <div className="mb-1.5 flex items-center justify-between gap-1 lg:mb-2">
                {weekdayLabel && (
                    <span className="text-[10px] font-medium uppercase tracking-wide text-zinc-500 xl:hidden">
                        {weekdayLabel}
                    </span>
                )}

                <span
                    className={`text-sm font-semibold ${isSelected
                            ? "text-violet-300"
                            : isHoliday
                                ? "text-amber-300"
                                : isSunday
                                    ? "text-violet-300"
                                    : "text-zinc-400"
                        }`}
                >
                    {dayNumber}
                </span>
            </div>

            <div
                className="flex min-w-0 items-center gap-0.5 lg:gap-1"
                onClick={(e) => {
                    if (!isSelectable) {
                        e.stopPropagation();
                    }
                }}
            >
                <input
                    type="text"
                    inputMode="numeric"
                    value={data.hours}
                    onChange={(e) =>
                        handleTimeChange("hours", e.target.value)
                    }
                    placeholder="00"
                    className={inputClassName}
                    aria-label={`Horas trabajadas el ${date}`}
                />

                <span className="text-xs text-zinc-600">:</span>

                <input
                    type="text"
                    inputMode="numeric"
                    value={data.minutes}
                    onChange={(e) =>
                        handleTimeChange("minutes", e.target.value)
                    }
                    placeholder="00"
                    className={inputClassName}
                    aria-label={`Minutos trabajados el ${date}`}
                />
            </div>
        </div>
    );
}
