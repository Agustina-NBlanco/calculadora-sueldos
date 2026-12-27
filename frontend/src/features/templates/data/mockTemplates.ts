import type { SalaryTemplate } from "../types/template"

export const mockTemplates: SalaryTemplate[] = [
    {
        id: "1",
        name: "Sueldo mensual",
        dailyHours: "8",
        currency: "ARS",
        rates: {
            normal: "5000",
            sunday: "7500",
            holiday: "7500",
        },
        holidaySundayRule: "HOLIDAY_PRIORITY",
        createdAt: "2026-09-01T10:00:00",
        updatedAt: "2026-09-01T10:00:00",
    },
    {
        id: "2",
        name: "Trabajo freelance",
        dailyHours: "6",
        currency: "USD",
        rates: {
            normal: "20",
            sunday: "30",
            holiday: "30",
        },
        holidaySundayRule: "HOLIDAY_PRIORITY",
        createdAt: "2026-09-05T12:00:00",
        updatedAt: "2026-09-05T12:00:00",
    },
    {
        id: "3",
        name: "Trabajo por hora",
        dailyHours: "4",
        currency: "ARS",
        rates: {
            normal: "3500",
            sunday: "5250",
            holiday: "5250",
        },
        holidaySundayRule: "SUNDAY_PRIORITY",
        createdAt: "2026-09-10T15:00:00",
        updatedAt: "2026-09-10T15:00:00",
    },
]
