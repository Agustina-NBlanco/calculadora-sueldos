import type { CurrencyCode, HolidaySundayRule, HourlyRates, } from "@/types/calculator"

export interface SalaryTemplate {
    id: string
    name: string
    dailyHours: string
    currency: CurrencyCode
    rates: HourlyRates
    holidaySundayRule: HolidaySundayRule
    createdAt: string
    updatedAt: string
}