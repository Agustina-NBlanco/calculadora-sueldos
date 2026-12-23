import { Clock3, Pencil, Trash2 } from "lucide-react"
import type { SalaryTemplate } from "@/features/templates/types/template"
import Card from "@/components/ui/Card"
import Button from "@/components/ui/Button"
import type { CurrencyCode } from "@/types/calculator"

interface TemplateItemProps {
    template: SalaryTemplate
    onEdit: (template: SalaryTemplate) => void
    onDelete: (id: string) => void
}

const currencySymbols: Record<CurrencyCode, string> = {
    ARS: "$",
    USD: "US$",
    EUR: "€",
}

export default function TemplateItem({ template, onEdit, onDelete, }: TemplateItemProps) {
    const symbol = currencySymbols[template.currency]

    return (
        <Card className="flex flex-col justify-between gap-5">
            <div>
                <div className="mb-3 flex items-start justify-between gap-3">
                    <div>
                        <h3 className="text-base font-semibold text-white">
                            {template.name}
                        </h3>

                        <div className="mt-2 flex items-center gap-2 text-sm text-zinc-400">
                            <Clock3 size={14} />
                            <span>{template.dailyHours} horas diarias</span>
                            <span>·</span>
                            <span>{template.currency}</span>
                        </div>
                    </div>

                    <span className="rounded-lg bg-violet-500/10 px-2.5 py-1 text-xs font-medium text-violet-400">
                        Plantilla
                    </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-lg bg-[#080d18] p-3">
                        <p className="text-sm text-center text-zinc-400 sm:text-left">
                            Normal
                        </p>

                        <p className="mt-1 text-base font-semibold text-center text-white sm:text-left">
                            {symbol}{template.rates.normal}
                        </p>
                    </div>

                    <div className="rounded-lg bg-[#080d18] p-3">
                        <p className="text-sm text-center text-zinc-400 sm:text-left">
                            Domingo
                        </p>

                        <p className="mt-1 text-base font-semibold text-center text-white sm:text-left">
                            {symbol}{template.rates.sunday}
                        </p>
                    </div>

                    <div className="rounded-lg bg-[#080d18] p-3">
                        <p className="text-sm text-center text-zinc-400 sm:text-left">
                            Feriado
                        </p>

                        <p className="mt-1 text-base font-semibold text-center text-white sm:text-left">
                            {symbol}{template.rates.holiday}
                        </p>
                    </div>
                </div>

                <p className="mt-3 text-sm text-zinc-400">
                    Prioridad:{" "}
                    <span className="text-zinc-400">
                        {template.holidaySundayRule === "HOLIDAY_PRIORITY"
                            ? "Feriado"
                            : "Domingo"}
                    </span>
                </p>
            </div>

            <div className="flex justify-end gap-2 border-t border-white/5 pt-4">
                <Button
                    type="button"
                    variant="ghost"
                    onClick={() => onEdit(template)}
                    className="px-3 py-2 text-sm font-medium"
                >
                    <Pencil size={14} className="mr-1.5 inline" />
                    Editar
                </Button>

                <Button
                    type="button"
                    variant="danger"
                    onClick={() => onDelete(template.id)}
                    className="px-3 py-2 text-sm font-medium"
                >
                    <Trash2 size={14} className="mr-1.5 inline" />
                    Eliminar
                </Button>
            </div>
        </Card>
    )
}
