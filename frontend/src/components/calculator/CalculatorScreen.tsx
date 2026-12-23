"use client";

import CalendarCard from "./calendar/CalendarCard"
import DiscountsCard from "./DiscountsCard"
import RatesCard from "./RatesCard"
import TemplateCard from "./TemplateCard"
import WorkConfigCard from "./WorkConfigCard"
import MoneySummary from "./MoneySummary"
import HoursSummary from "./HoursSummary"
import useCalculator from "@/features/calculator/hooks/useCalculator";
import CalculatorHeader from "./CalculatorHeader";
import useTemplates from "@/features/templates/hooks/useTemplates"
import type { SalaryTemplate } from "@/features/templates/types/template"

export default function CalculatorScreen() {
    const {
        period,
        dailyHours,
        currency,
        discounts,
        workDays,
        rates,
        holidaySundayRule,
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
    } = useCalculator()

    const { templates } = useTemplates()

    const handleTemplateSelect = (template: SalaryTemplate) => {
        setDailyHours(template.dailyHours)
        setCurrency(template.currency)
        setRates({ ...template.rates })
        setHolidaySundayRule(template.holidaySundayRule)
    }

    return (
        <div className="min-h-screen p-6 lg:p-8">
            <div className="mx-auto max-w-[1600px]">
                <CalculatorHeader
                    month={period.month}
                    year={period.year}
                    onPreviousMonth={goToPreviousMonth}
                    onNextMonth={goToNextMonth}
                />
                <section className="grid gap-4 xl:grid-cols-[1fr_2fr_1fr]">
                    <TemplateCard
                        templates={templates}
                        onSelect={handleTemplateSelect}
                    />

                    <RatesCard
                        rates={rates}
                        currency={currency}
                        onRatesChange={setRates}
                    />

                    <WorkConfigCard
                        dailyHours={dailyHours}
                        onDailyHoursChange={setDailyHours}
                        currency={currency}
                        onCurrencyChange={setCurrency}
                        holidaySundayRule={holidaySundayRule}
                        onHolidaySundayRuleChange={setHolidaySundayRule}
                    />
                </section>

                {missingRates.length > 0 && (
                    <div
                        role="status"
                        className="mt-4 rounded-xl border border-amber-500/20 bg-amber-500/5 px-4 py-3"
                    >
                        <p className="text-sm font-medium text-amber-300">
                            Faltan tarifas para completar el cálculo
                        </p>

                        <p className="mt-1 text-xs text-zinc-400">
                            Completá las siguientes tarifas:{" "}
                            {missingRates.join(", ")}. El importe mostrado
                            será parcial hasta que las completes.
                        </p>
                    </div>
                )}

                <section className="mt-4 grid items-stretch gap-4 xl:grid-cols-[minmax(0,1fr)_400px]">
                    <div className="flex min-w-0 flex-col gap-4">
                        <CalendarCard
                            period={period}
                            dailyHours={dailyHours}
                            workDays={workDays}
                            onWorkDaysChange={setWorkDays}
                        />

                        <HoursSummary
                            workDays={workDays}
                            period={period}
                        />
                    </div>

                    <div className="flex min-w-0 flex-col gap-4">
                        <DiscountsCard
                            discounts={discounts}
                            onAddDiscount={addDiscount}
                            onRemoveDiscount={removeDiscount}
                            onUpdateDiscount={updateDiscount}
                        />

                        <MoneySummary
                            salary={salarySummary}
                            discountSummary={discountSummary}
                            missingRates={missingRates}
                            currency={currency}
                        />
                    </div>
                </section>
            </div>
        </div>
    );
}