"use client"

import { useState } from "react"
import type { CurrencyCode, Discount, HolidaySundayRule, WorkDay } from "@/types/calculator"
import { calculateDiscounts, calculateHours, calculateSalary } from "@/utils/calculation"

export default function useCalculator() {
    const [period, setPeriod] = useState(() => {
        const today = new Date()

        return {
            month: today.getMonth(),
            year: today.getFullYear(),
        }
    })

    const [dailyHours, setDailyHours] = useState("8")
    const [currency, setCurrency] = useState<CurrencyCode>("ARS")
    const [discounts, setDiscounts] = useState<Discount[]>([])
    const [workDays, setWorkDays] = useState<Record<string, WorkDay>>({})
    const [rates, setRates] = useState({ normal: "", sunday: "", holiday: "" })

    const [holidaySundayRule, setHolidaySundayRule] = useState<HolidaySundayRule>("HOLIDAY_PRIORITY")

    const hoursSummary = calculateHours(workDays, period)

    const salarySummary = calculateSalary(
        hoursSummary,
        rates,
        holidaySundayRule
    )

    const discountSummary = calculateDiscounts(
        salarySummary.grossAmountCents,
        discounts
    )

    const isValidRate = (rate: string) => {
        const normalizedRate = rate.trim().replace(",", ".");

        if (normalizedRate === "") {
            return false;
        }

        const value = Number(normalizedRate);

        return Number.isFinite(value) && value >= 0;
    };

    const missingRates: string[] = [];

    const sundayMinutesForPay =
        hoursSummary.sundayMinutes +
        (holidaySundayRule === "SUNDAY_PRIORITY"
            ? hoursSummary.sundayHolidayMinutes
            : 0);

    const holidayMinutesForPay =
        hoursSummary.holidayMinutes -
        (holidaySundayRule === "SUNDAY_PRIORITY"
            ? hoursSummary.sundayHolidayMinutes
            : 0);

    if (hoursSummary.normalMinutes > 0 && !isValidRate(rates.normal)) {
        missingRates.push("hora normal");
    }

    if (sundayMinutesForPay > 0 && !isValidRate(rates.sunday)) {
        missingRates.push("hora domingo");
    }

    if (holidayMinutesForPay > 0 && !isValidRate(rates.holiday)) {
        missingRates.push("hora feriado");
    }

    const addDiscount = () => {
        setDiscounts((current) => [
            ...current,
            {
                id: crypto.randomUUID(),
                name: `Descuento ${current.length + 1}`,
                type: "percentage",
                value: "",
            },
        ])
    }

    const removeDiscount = (id: string) => {
        setDiscounts((current) =>
            current.filter((discount) => discount.id !== id)
        )
    }

    type EditableDiscountField = "name" | "value" | "type"

    const updateDiscount = (id: string, field: EditableDiscountField, value: string) => {
        setDiscounts((current) =>
            current.map((discount) =>
                discount.id === id
                    ? { ...discount, [field]: value }
                    : discount
            )
        )
    }

    const goToPreviousMonth = () => {
        setPeriod((current) => {
            if (current.month === 0) {
                return {
                    month: 11,
                    year: current.year - 1,
                }
            }

            return {
                ...current,
                month: current.month - 1,
            }
        })
    }

    const goToNextMonth = () => {
        setPeriod((current) => {
            if (current.month === 11) {
                return {
                    month: 0,
                    year: current.year + 1,
                }
            }

            return {
                ...current,
                month: current.month + 1,
            }
        })
    }

    return {
        period,
        dailyHours,
        currency,
        discounts,
        workDays,
        rates,
        holidaySundayRule,
        hoursSummary,
        salarySummary,
        discountSummary,
        missingRates,
        setDailyHours,
        setCurrency,
        setWorkDays,
        setRates,
        setHolidaySundayRule,
        addDiscount,
        removeDiscount,
        updateDiscount,
        goToPreviousMonth,
        goToNextMonth,
    }
}
