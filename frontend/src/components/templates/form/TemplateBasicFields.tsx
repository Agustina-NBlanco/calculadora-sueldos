import type { CurrencyCode } from "@/types/calculator";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";

interface TemplateBasicFieldsProps {
    name: string;
    dailyHours: string;
    currency: CurrencyCode;
    onNameChange: (value: string) => void;
    onDailyHoursChange: (value: string) => void;
    onCurrencyChange: (value: CurrencyCode) => void;
}

export default function TemplateBasicFields({
    name,
    dailyHours,
    currency,
    onNameChange,
    onDailyHoursChange,
    onCurrencyChange,
}: TemplateBasicFieldsProps) {
    return (
        <>
            <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-400">
                    Nombre de la plantilla
                </label>

                <Input
                    value={name}
                    onChange={(e) => onNameChange(e.target.value)}
                    placeholder="Ej: Trabajo de oficina"
                    required
                    className="w-full"
                />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-400">
                        Horas diarias
                    </label>

                    <Input
                        type="number"
                        min="0"
                        max="24"
                        step="0.5"
                        value={dailyHours}
                        onChange={(e) => onDailyHoursChange(e.target.value)}
                        required
                        className="w-full"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-400">
                        Moneda
                    </label>

                    <Select
                        value={currency}
                        onChange={(e) =>
                            onCurrencyChange(e.target.value as CurrencyCode)
                        }
                        className="w-full"
                    >
                        <option value="ARS">Peso argentino (ARS)</option>
                        <option value="USD">Dólar estadounidense (USD)</option>
                        <option value="EUR">Euro (EUR)</option>
                    </Select>
                </div>
            </div>
        </>
    );
}