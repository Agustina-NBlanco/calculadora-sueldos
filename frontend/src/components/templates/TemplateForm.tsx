"use client"

import { useState } from "react"
import type { HolidaySundayRule, HourlyRates, } from "@/types/calculator"
import type { SalaryTemplate } from "@/features/templates/types/template"
import Card from "@/components/ui/Card"
import CardHeader from "@/components/ui/CardHeader"
import Select from "@/components/ui/Select"
import { FileText } from "lucide-react"
import TemplateBasicFields from "./form/TemplateBasicFields";
import TemplateRatesFields from "./form/TemplateRatesFields";
import TemplateFormActions from "./form/TemplateFormActions";


export type TemplateFormData = Omit<
    SalaryTemplate,
    "id" | "createdAt" | "updatedAt"
>

interface TemplateFormProps {
    initialData?: SalaryTemplate | null
    onSubmit: (data: TemplateFormData) => void
    onCancel: () => void
}

const emptyForm: TemplateFormData = {
    name: "",
    dailyHours: "8",
    currency: "ARS",
    rates: {
        normal: "",
        sunday: "",
        holiday: "",
    },
    holidaySundayRule: "HOLIDAY_PRIORITY",
}

export default function TemplateForm(props: TemplateFormProps) {
    const formKey = props.initialData?.id ?? "new"

    return <TemplateFormContent key={formKey} {...props} />
}

function TemplateFormContent({
    initialData,
    onSubmit,
    onCancel,
}: TemplateFormProps) {
    const [form, setForm] = useState<TemplateFormData>(() => {
        if (!initialData) return emptyForm

        return {
            name: initialData.name,
            dailyHours: initialData.dailyHours,
            currency: initialData.currency,
            rates: { ...initialData.rates },
            holidaySundayRule: initialData.holidaySundayRule,
        }
    })

    const updateRate = (field: keyof HourlyRates, value: string) => {
        setForm((current) => ({
            ...current,
            rates: {
                ...current.rates,
                [field]: value,
            },
        }))
    }

    const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()
        onSubmit(form)
    }

    return (
        <Card>
            <CardHeader
                icon={<FileText size={19} />}
                title={initialData ? "Editar plantilla" : "Nueva plantilla"}
                description="Configurá los valores que querés reutilizar en tus cálculos."
            />

            <form onSubmit={handleSubmit} className="space-y-5">
                <TemplateBasicFields
                    name={form.name}
                    dailyHours={form.dailyHours}
                    currency={form.currency}
                    onNameChange={(value) =>
                        setForm((current) => ({
                            ...current,
                            name: value,
                        }))
                    }
                    onDailyHoursChange={(value) =>
                        setForm((current) => ({
                            ...current,
                            dailyHours: value,
                        }))
                    }
                    onCurrencyChange={(value) =>
                        setForm((current) => ({
                            ...current,
                            currency: value,
                        }))
                    }
                />

                <TemplateRatesFields rates={form.rates} onRateChange={updateRate} />

                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-400">
                        Prioridad cuando un día es domingo y feriado
                    </label>

                    <Select
                        value={form.holidaySundayRule}
                        onChange={(e) =>
                            setForm((current) => ({
                                ...current,
                                holidaySundayRule: e.target.value as HolidaySundayRule,
                            }))
                        }
                        className="w-full"
                    >
                        <option value="HOLIDAY_PRIORITY">
                            Priorizar tarifa de feriado
                        </option>
                        <option value="SUNDAY_PRIORITY">
                            Priorizar tarifa de domingo
                        </option>
                    </Select>
                </div>

                <TemplateFormActions
                    isEditing={!!initialData}
                    onCancel={onCancel}
                />
            </form>
        </Card>
    )
}
