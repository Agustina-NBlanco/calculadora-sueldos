
import type { SavedCalculation } from "../types/calculation"

export const mockCalculations: SavedCalculation[] = [
    {
        id: "1",
        name: "Sueldo mensual",
        month: 8,
        year: 2026,
        createdAt: "2026-09-30T18:30:00",
        currency: "ARS",

        hours: {
            totalMinutes: 10200,
            normalMinutes: 9600,
            sundayMinutes: 600,
            holidayMinutes: 600,
            sundayHolidayMinutes: 0,
        },

        rates: {
            normal: "5000",
            sunday: "7500",
            holiday: "7500",
        },

        holidaySundayRule: "HOLIDAY_PRIORITY",

        discounts: [
            {
                id: 1,
                name: "Adelanto",
                type: "fixed_amount",
                value: "100000",
                amountCents: 10000000,
            },
        ],

        grossAmountCents: 95000000,
        totalDiscountsCents: 10000000,
        finalAmountCents: 85000000,
    },
    {
        id: "2",
        name: "Trabajo freelance",
        month: 7,
        year: 2026,
        createdAt: "2026-08-31T15:00:00",
        currency: "USD",

        hours: {
            totalMinutes: 4800,
            normalMinutes: 4800,
            sundayMinutes: 0,
            holidayMinutes: 0,
            sundayHolidayMinutes: 0,
        },

        rates: {
            normal: "10",
            sunday: "15",
            holiday: "15",
        },

        holidaySundayRule: "HOLIDAY_PRIORITY",

        discounts: [
            {
                id: 1,
                name: "Comisión",
                type: "percentage",
                value: "10",
                amountCents: 8000,
            },
        ],

        grossAmountCents: 80000,
        totalDiscountsCents: 8000,
        finalAmountCents: 72000,
    },
    {
        id: "3",
        name: "Sueldo mensual",
        month: 6,
        year: 2026,
        createdAt: "2026-07-31T12:00:00",
        currency: "ARS",

        hours: {
            totalMinutes: 9960,
            normalMinutes: 9000,
            sundayMinutes: 480,
            holidayMinutes: 480,
            sundayHolidayMinutes: 0,
        },

        rates: {
            normal: "5000",
            sunday: "7500",
            holiday: "7500",
        },

        holidaySundayRule: "HOLIDAY_PRIORITY",

        discounts: [
            {
                id: 1,
                name: "Descuento administrativo",
                type: "fixed_amount",
                value: "70000",
                amountCents: 7000000,
            },
        ],

        grossAmountCents: 87000000,
        totalDiscountsCents: 7000000,
        finalAmountCents: 80000000,
    },
]
