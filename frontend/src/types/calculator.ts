export interface WorkDay {
    hours: string
    minutes: string
    isHoliday: boolean
}

export interface CalendarDay {
    date: string
    dayNumber: number
    isSunday: boolean
    isCurrentMonth: boolean
}

export interface CalendarWeek {
    days: CalendarDay[]
}

export interface CalculationPeriod {
    month: number
    year: number
}

export type DiscountType = "percentage" | "fixed_amount"

export interface Discount {
    id: string
    name: string
    type: DiscountType
    value: string
}

export interface HourlyRates {
    normal: string
    sunday: string
    holiday: string
}

export type HolidaySundayRule =
    | "HOLIDAY_PRIORITY"
    | "SUNDAY_PRIORITY"

export type CurrencyCode = "ARS" | "USD" | "EUR"