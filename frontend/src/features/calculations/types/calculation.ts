import type { CurrencyCode, DiscountType, HolidaySundayRule, HourlyRates, } from "@/types/calculator"

export interface SavedCalculationHours {
    totalMinutes: number
    normalMinutes: number
    sundayMinutes: number
    holidayMinutes: number
    sundayHolidayMinutes: number
}

export interface SavedDiscount {
    id: number
    name: string
    type: DiscountType
    value: string
    amountCents: number
}

export interface SavedCalculation {
    id: string
    name: string
    month: number
    year: number
    createdAt: string
    currency: CurrencyCode

    hours: SavedCalculationHours
    rates: HourlyRates
    holidaySundayRule: HolidaySundayRule
    discounts: SavedDiscount[]

    grossAmountCents: number
    totalDiscountsCents: number
    finalAmountCents: number
}
