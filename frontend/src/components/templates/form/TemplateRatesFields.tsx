import type { HourlyRates } from "@/types/calculator";
import Input from "@/components/ui/Input";

interface TemplateRatesFieldsProps {
    rates: HourlyRates;
    onRateChange: (field: keyof HourlyRates, value: string) => void;
}

export default function TemplateRatesFields({ rates, onRateChange }: TemplateRatesFieldsProps) {
    const fields: { key: keyof HourlyRates; label: string }[] = [
        { key: "normal", label: "Normal" },
        { key: "sunday", label: "Domingo" },
        { key: "holiday", label: "Feriado" },
    ];

    return (
        <div>
            <h3 className="mb-3 text-sm font-semibold text-white">
                Tarifas por hora
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {fields.map((field) => (
                    <div key={field.key} className="space-y-2">
                        <label className="text-sm text-zinc-400">
                            {field.label}
                        </label>

                        <Input
                            type="text"
                            inputMode="decimal"
                            value={rates[field.key]}
                            onChange={(e) =>
                                onRateChange(field.key, e.target.value)
                            }
                            placeholder="0.00"
                            required
                            className="w-full"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}