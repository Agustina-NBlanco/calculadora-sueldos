"use client"

import { Clock3 } from "lucide-react"
import Card from "@/components/ui/Card"
import CardHeader from "@/components/ui/CardHeader"
import Input from "@/components/ui/Input"
import type { CurrencyCode, HourlyRates } from "@/types/calculator"

interface RatesCardProps {
    rates: HourlyRates
    currency: CurrencyCode
    onRatesChange: (rates: HourlyRates) => void
}

export default function RatesCard({ rates, currency, onRatesChange, }: RatesCardProps) {
    const updateRate = (field: keyof HourlyRates, value: string) => {
        const normalizedValue = value.replace(",", ".")

        if (normalizedValue === "") {
            onRatesChange({
                ...rates,
                [field]: "",
            })
            return
        }

        if (!/^\d*\.?\d*$/.test(normalizedValue)) {
            return
        }

        onRatesChange({
            ...rates,
            [field]: normalizedValue,
        })
    }

    const currencySymbol: Record<CurrencyCode, string> = {
        ARS: "$",
        USD: "US$",
        EUR: "€",
    }

    const currencyPadding = currency === "USD" ? "pl-11" : "pl-8"

    return (
        <Card>
            <CardHeader
                icon={<Clock3 size={19} />}
                title="Tarifas por hora"
                description="Indicá cuánto te pagan por cada tipo de hora."
            />

            <div className="space-y-4">
                <div>
                    <label htmlFor="normalRate" className="mb-2 block text-sm font-medium text-zinc-300">
                        Hora normal
                    </label>

                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-base text-zinc-400">
                            {currencySymbol[currency]}
                        </span>

                        <Input
                            id="normalRate"
                            type="text"
                            inputMode="decimal"
                            value={rates.normal}
                            onChange={(event) =>
                                updateRate("normal", event.target.value)
                            }
                            placeholder="0"
                            className={`w-full ${currencyPadding}`}
                            autoComplete="off"
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="sundayRate" className="mb-2 block text-sm font-medium text-zinc-300">
                        Hora domingo
                    </label>

                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-base text-zinc-400">
                            {currencySymbol[currency]}
                        </span>

                        <Input
                            id="sundayRate"
                            type="text"
                            inputMode="decimal"
                            value={rates.sunday}
                            onChange={(event) =>
                                updateRate("sunday", event.target.value)
                            }
                            placeholder="0"
                            className={`w-full ${currencyPadding}`}
                            autoComplete="off"
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="holidayRate" className="mb-2 block text-sm font-medium text-zinc-300">
                        Hora feriado
                    </label>

                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-base text-zinc-400">
                            {currencySymbol[currency]}
                        </span>

                        <Input
                            id="holidayRate"
                            type="text"
                            inputMode="decimal"
                            value={rates.holiday}
                            onChange={(event) =>
                                updateRate("holiday", event.target.value)
                            }
                            placeholder="0"
                            className={`w-full ${currencyPadding}`}
                            autoComplete="off"
                        />
                    </div>
                </div>
            </div>
        </Card>
    )
}
