"use client"

import { useState } from "react"
import { WorkDay } from "@/types/calculator"

export type SelectionMode = "hours" | "holidays" | null

interface UseCalendarSelectionProps {
    dailyHours: string
    workDays: Record<string, WorkDay>
    onWorkDaysChange: (workDays: Record<string, WorkDay>) => void
}

export default function useCalendarSelection({ dailyHours, workDays, onWorkDaysChange, }: UseCalendarSelectionProps) {
    const [selectionMode, setSelectionMode] = useState<SelectionMode>(null)
    const [selectedDays, setSelectedDays] = useState<string[]>([])

    const updateDay = (date: string, field: keyof WorkDay, value: string | boolean) => {
        onWorkDaysChange({
            ...workDays,
            [date]: {
                hours: workDays[date]?.hours ?? "",
                minutes: workDays[date]?.minutes ?? "",
                isHoliday: workDays[date]?.isHoliday ?? false,
                [field]: value,
            },
        })
    }

    const toggleDaySelection = (date: string) => {
        setSelectedDays((current) =>
            current.includes(date)
                ? current.filter((day) => day !== date)
                : [...current, date]
        )
    }

    const toggleHoursSelection = () => {
        setSelectedDays([])
        setSelectionMode((current) => current === "hours" ? null : "hours")
    }

    const cancelSelection = () => {
        setSelectedDays([])
        setSelectionMode(null)
    }

    const applyHours = () => {
        const hoursValue = Number(dailyHours)

        if (!Number.isFinite(hoursValue) || hoursValue <= 0) {
            return
        }

        const totalMinutes = Math.round(hoursValue * 60)

        if (totalMinutes > 24 * 60) {
            return
        }

        const hours = Math.floor(totalMinutes / 60)
        const minutes = totalMinutes % 60
        const updatedWorkDays = { ...workDays }

        selectedDays.forEach((date) => {
            updatedWorkDays[date] = {
                hours: String(hours).padStart(2, "0"),
                minutes: String(minutes).padStart(2, "0"),
                isHoliday: workDays[date]?.isHoliday ?? false,
            }
        })

        onWorkDaysChange(updatedWorkDays)
        cancelSelection()
    }

    const applyHolidays = () => {
        const updatedWorkDays = { ...workDays }

        selectedDays.forEach((date) => {
            updatedWorkDays[date] = {
                hours: workDays[date]?.hours ?? "",
                minutes: workDays[date]?.minutes ?? "",
                isHoliday: !(workDays[date]?.isHoliday ?? false),
            }
        })

        onWorkDaysChange(updatedWorkDays)
        cancelSelection()
    }

    const toggleHolidaySelection = () => {
        if (selectionMode === "holidays") {
            cancelSelection()
            return
        }

        setSelectedDays([])
        setSelectionMode("holidays")
    }

    return {
        selectionMode,
        selectedDays,
        updateDay,
        toggleDaySelection,
        toggleHoursSelection,
        toggleHolidaySelection,
        applyHours,
        applyHolidays,
        cancelSelection,
    }
}
