"use client";

import { Clock3 } from "lucide-react";
import Card from "@/components/ui/Card";
import CardHeader from "@/components/ui/CardHeader";
import RateField from "@/components/calculator/rates/RateField";
import type { CurrencyCode, HourlyRates } from "@/types/calculator";

interface RatesCardProps {
    rates: HourlyRates;
    currency: CurrencyCode;
    onRatesChange: (rates: HourlyRates) => void;
}

export default function RatesCard({
    rates,
    currency,
    onRatesChange,
}: RatesCardProps) {
    const updateRate = (field: keyof HourlyRates, value: string) => {
        const normalizedValue = value.replace(",", ".");

        if (normalizedValue === "") {
            onRatesChange({
                ...rates,
                [field]: "",
            });
            return;
        }

        if (!/^\d*\.?\d*$/.test(normalizedValue)) {
            return;
        }

        onRatesChange({
            ...rates,
            [field]: normalizedValue,
        });
    };

    const currencySymbol: Record<CurrencyCode, string> = {
        ARS: "$",
        USD: "US$",
        EUR: "€",
    };

    const currencyPadding = currency === "USD" ? "pl-11" : "pl-8";

    return (
        <Card>
            <CardHeader
                icon={<Clock3 size={19} />}
                title="Tarifas por hora"
                description="Indicá cuánto te pagan por cada tipo de hora."
            />

            <div className="space-y-4">
                <RateField
                    id="normalRate"
                    label="Hora normal"
                    value={rates.normal}
                    currencySymbol={currencySymbol[currency]}
                    currencyPadding={currencyPadding}
                    onChange={(value) => updateRate("normal", value)}
                />

                <RateField
                    id="sundayRate"
                    label="Hora domingo"
                    value={rates.sunday}
                    currencySymbol={currencySymbol[currency]}
                    currencyPadding={currencyPadding}
                    onChange={(value) => updateRate("sunday", value)}
                />

                <RateField
                    id="holidayRate"
                    label="Hora feriado"
                    value={rates.holiday}
                    currencySymbol={currencySymbol[currency]}
                    currencyPadding={currencyPadding}
                    onChange={(value) => updateRate("holiday", value)}
                />
            </div>
        </Card>
    );
}
