"use client"

import { useState } from "react"
import type { ChangeEvent } from "react"
import { FileText } from "lucide-react"
import type { SalaryTemplate } from "@/features/templates/types/template"
import Card from "../ui/Card"
import CardHeader from "../ui/CardHeader"
import Select from "../ui/Select"


interface TemplateCardProps {
    templates: SalaryTemplate[]
    onSelect: (template: SalaryTemplate) => void
}

export default function TemplateCard({ templates, onSelect, }: TemplateCardProps) {
    const [selectedTemplateId, setSelectedTemplateId] = useState("")

    const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
        const templateId = event.target.value

        setSelectedTemplateId(templateId)

        const selectedTemplate = templates.find(
            (template) => template.id === templateId
        )

        if (selectedTemplate) {
            onSelect(selectedTemplate)
        }
    }

    return (
        <Card>
            <CardHeader
                icon={<FileText size={19} />}
                title="Plantilla"
                description="Usá una plantilla o configurá las tarifas manualmente."
            />

            <div>
                <label htmlFor="template" className="sr-only">
                    Plantilla
                </label>

                <Select
                    id="template"
                    value={selectedTemplateId}
                    onChange={handleChange}
                    className="w-full"
                >
                    <option value="">Seleccionar plantilla</option>

                    {templates.map((template) => (
                        <option key={template.id} value={template.id}>
                            {template.name}
                        </option>
                    ))}
                </Select>

                <p className="mt-3 text-sm leading-6 text-zinc-400">
                    Podés usar una plantilla guardada o configurar las tarifas
                    manualmente para este cálculo.
                </p>
            </div>
        </Card>
    )
}