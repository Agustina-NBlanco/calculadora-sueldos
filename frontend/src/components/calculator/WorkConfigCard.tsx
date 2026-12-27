import { Settings2 } from "lucide-react"
import Card from "@/components/ui/Card"
import CardHeader from "@/components/ui/CardHeader"
import Input from "@/components/ui/Input"
import Select from "@/components/ui/Select"
import type { CurrencyCode, HolidaySundayRule } from "@/types/calculator"

interface WorkConfigCardProps {
    dailyHours: string
    onDailyHoursChange: (value: string) => void
    currency: CurrencyCode
    onCurrencyChange: (value: CurrencyCode) => void
    holidaySundayRule: HolidaySundayRule
    onHolidaySundayRuleChange: (value: HolidaySundayRule) => void
}

export default function WorkConfigCard({
    dailyHours,
    onDailyHoursChange,
    currency,
    onCurrencyChange,
    holidaySundayRule,
    onHolidaySundayRuleChange
}: WorkConfigCardProps) {
    return (
        <Card>
            <CardHeader
                icon={<Settings2 size={19} />}
                title="Jornada y moneda"
                description="Configurá los datos generales del cálculo."
            />

            <div className="space-y-4">
                <div>
                    <label htmlFor="dailyHours" className="mb-2 block text-sm font-medium text-zinc-300">
                        Jornada diaria estándar
                        <span className="ml-1 text-zinc-400">
                            (opcional)
                        </span>
                    </label>

                    <div className="flex">
                        <Input id="dailyHours" type="text" inputMode="decimal" value={dailyHours} onChange={(event) =>
                            onDailyHoursChange(
                                event.target.value.replace(
                                    /[^0-9.]|(?<=\..*)\./g,
                                    ""
                                )
                            )
                        }
                            placeholder="8"
                            className="w-full rounded-r-none"
                        />

                        <span className="flex items-center rounded-r-lg border border-l-0 border-white/10 bg-[#0d1422] px-3 text-sm text-zinc-300">
                            horas
                        </span>
                    </div>
                </div>

                <div>
                    <label htmlFor="currency" className="mb-2 block text-sm font-medium text-zinc-300">
                        Moneda
                    </label>

                    <Select
                        id="currency"
                        value={currency}
                        onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
                        className="w-full"
                    >
                        <option value="ARS">Peso argentino ($)</option>
                        <option value="USD">Dólar estadounidense (US$)</option>
                        <option value="EUR">Euro (€)</option>
                    </Select>
                </div>


                <div>
                    <label
                        htmlFor="holidaySundayRule"
                        className="mb-2 block text-sm font-medium text-zinc-300"
                    >
                        Prioridad en domingo feriado
                    </label>

                    <Select
                        id="holidaySundayRule"
                        value={holidaySundayRule}
                        onChange={(event) =>
                            onHolidaySundayRuleChange(
                                event.target.value as HolidaySundayRule
                            )
                        }
                        className="w-full"
                    >
                        <option value="HOLIDAY_PRIORITY">
                            Prioridad feriado
                        </option>

                        <option value="SUNDAY_PRIORITY">
                            Prioridad domingo
                        </option>
                    </Select>

                    <p className="mt-2 text-sm leading-6 text-zinc-400">
                        Define qué tarifa se aplica cuando un día es domingo y feriado.
                    </p>
                </div>

            </div>
        </Card>
    )
}