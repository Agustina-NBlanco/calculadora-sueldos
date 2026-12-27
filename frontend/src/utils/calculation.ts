import type { CalculationPeriod, Discount, HolidaySundayRule, HourlyRates, WorkDay } from "@/types/calculator"

export interface HoursSummaryResult {
    totalMinutes: number
    normalMinutes: number
    sundayMinutes: number
    holidayMinutes: number
    sundayHolidayMinutes: number
}

export interface SalarySummaryResult {
    normalAmountCents: number
    sundayAmountCents: number
    holidayAmountCents: number
    grossAmountCents: number
}

export interface DiscountSummaryResult {
    totalDiscountsCents: number
    finalAmountCents: number
    appliedDiscounts: {
        id: string
        name: string
        amountCents: number
    }[]
}


export function calculateDiscounts(grossAmountCents: number, discounts: Discount[]): DiscountSummaryResult {
    const appliedDiscounts: DiscountSummaryResult["appliedDiscounts"] = []

    const grossCents = Number.isFinite(grossAmountCents) ? Math.max(0, Math.round(grossAmountCents)) : 0

    let remainingAmountCents = grossCents

    const validDiscounts = discounts
        .map((discount) => ({
            ...discount,
            normalizedValue: discount.value.trim().replace(",", "."),
        }))
        .filter((discount) => {
            const value = Number(discount.normalizedValue)

            if (!discount.name.trim() || discount.normalizedValue === "") {
                return false
            }

            if (!Number.isFinite(value) || value <= 0) {
                return false
            }

            if (discount.type !== "percentage" && discount.type !== "fixed_amount") {
                return false
            }

            return discount.type !== "percentage" || value <= 100
        })

    const percentageDiscounts = validDiscounts.filter(discount => discount.type === "percentage")

    for (const discount of percentageDiscounts) {
        const percentage = Number(discount.normalizedValue)

        const requestedAmountCents = Math.round(
            (grossCents * percentage) / 100
        )

        const amountCents = Math.min(
            requestedAmountCents,
            remainingAmountCents
        )

        if (amountCents <= 0) {
            continue
        }

        appliedDiscounts.push({
            id: discount.id,
            name: discount.name,
            amountCents,
        })

        remainingAmountCents -= amountCents
    }

    const fixedDiscounts = validDiscounts.filter(discount => discount.type === "fixed_amount")

    for (const discount of fixedDiscounts) {
        const value = Number(discount.normalizedValue)

        const requestedAmountCents = Math.round(value * 100)

        const amountCents = Math.min(
            requestedAmountCents,
            remainingAmountCents
        )

        if (amountCents <= 0) {
            continue
        }

        appliedDiscounts.push({
            id: discount.id,
            name: discount.name,
            amountCents,
        })

        remainingAmountCents -= amountCents
    }

    const totalDiscountsCents = grossCents - remainingAmountCents

    return {
        totalDiscountsCents,
        finalAmountCents: remainingAmountCents,
        appliedDiscounts,
    }
}


function parseHourlyRateCents(rate: string): number | null {
    const normalizedRate = rate.trim().replace(",", ".")

    if (normalizedRate === "") {
        return null
    }

    const value = Number(normalizedRate)

    if (!Number.isFinite(value) || value < 0) {
        return null
    }

    const amountCents = Math.round(value * 100)

    if (!Number.isSafeInteger(amountCents)) {
        return null
    }

    return amountCents
}

export function calculateSalary(
    hours: HoursSummaryResult,
    rates: HourlyRates,
    holidaySundayRule: HolidaySundayRule
): SalarySummaryResult {
    const normalRateCents = parseHourlyRateCents(rates.normal) ?? 0
    const sundayRateCents = parseHourlyRateCents(rates.sunday) ?? 0
    const holidayRateCents = parseHourlyRateCents(rates.holiday) ?? 0

    const sundayMinutesForPay =
        hours.sundayMinutes +
        (holidaySundayRule === "SUNDAY_PRIORITY"
            ? hours.sundayHolidayMinutes
            : 0)

    const holidayMinutesForPay =
        hours.holidayMinutes -
        (holidaySundayRule === "SUNDAY_PRIORITY"
            ? hours.sundayHolidayMinutes
            : 0)

    const normalAmountCents = Math.round(
        (hours.normalMinutes * normalRateCents) / 60
    )

    const sundayAmountCents = Math.round(
        (sundayMinutesForPay * sundayRateCents) / 60
    )

    const holidayAmountCents = Math.round(
        (holidayMinutesForPay * holidayRateCents) / 60
    )

    const grossAmountCents =
        normalAmountCents + sundayAmountCents + holidayAmountCents

    return {
        normalAmountCents,
        sundayAmountCents,
        holidayAmountCents,
        grossAmountCents,
    }
}


export function calculateHours(workDays: Record<string, WorkDay>, period: CalculationPeriod): HoursSummaryResult {
    const summary: HoursSummaryResult = {
        totalMinutes: 0,
        normalMinutes: 0,
        sundayMinutes: 0,
        holidayMinutes: 0,
        sundayHolidayMinutes: 0,
    }

    for (const [date, workDay] of Object.entries(workDays)) {
        const [year, month, day] = date.split("-").map(Number)

        if (year !== period.year || month !== period.month + 1) {
            continue
        }

        const hours = Number(workDay.hours)
        const minutes = Number(workDay.minutes)

        const hasInvalidHours =
            !Number.isInteger(hours) || hours < 0 || hours > 24

        const hasInvalidMinutes =
            !Number.isInteger(minutes) || minutes < 0 || minutes > 59

        const exceedsDailyLimit = hours === 24 && minutes > 0

        if (hasInvalidHours || hasInvalidMinutes || exceedsDailyLimit) {
            continue
        }

        const totalMinutes = hours * 60 + minutes

        if (totalMinutes <= 0) {
            continue
        }

        summary.totalMinutes += totalMinutes

        const isSunday = new Date(year, month - 1, day).getDay() === 0

        if (workDay.isHoliday) {
            summary.holidayMinutes += totalMinutes

            if (isSunday) {
                summary.sundayHolidayMinutes += totalMinutes
            }
        } else if (isSunday) {
            summary.sundayMinutes += totalMinutes
        } else {
            summary.normalMinutes += totalMinutes
        }
    }

    return summary
}