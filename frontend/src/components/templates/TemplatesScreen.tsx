"use client"

import { useState } from "react"
import { FilePlus2 } from "lucide-react"
import useTemplates from "@/features/templates/hooks/useTemplates"
import type { SalaryTemplate } from "@/features/templates/types/template"
import Button from "@/components/ui/Button"
import TemplateForm, { type TemplateFormData, } from "./TemplateForm"
import TemplateList from "./TemplateList"

export default function TemplatesScreen() {
    const {
        templates,
        addTemplate,
        updateTemplate,
        removeTemplate,
    } = useTemplates()

    const [isFormOpen, setIsFormOpen] = useState(false)
    const [editingTemplate, setEditingTemplate] =
        useState<SalaryTemplate | null>(null)

    const handleCreate = () => {
        setEditingTemplate(null)
        setIsFormOpen(true)
    }

    const handleEdit = (template: SalaryTemplate) => {
        setEditingTemplate(template)
        setIsFormOpen(true)
    }

    const handleCancel = () => {
        setIsFormOpen(false)
        setEditingTemplate(null)
    }

    const handleSubmit = (data: TemplateFormData) => {
        if (editingTemplate) {
            updateTemplate(editingTemplate.id, data)
        } else {
            addTemplate(data)
        }

        handleCancel()
    }

    const handleDelete = (id: string) => {
        const confirmed = window.confirm(
            "¿Estás seguro de que querés eliminar esta plantilla?"
        )

        if (!confirmed) return

        removeTemplate(id)
    }

    return (
        <div className="space-y-6 p-4 sm:p-6 lg:p-8">
            <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-3xl font-semibold tracking-tight text-white">
                        Plantillas
                    </h1>

                    <p className="mt-2 text-sm text-zinc-400">
                        Guardá configuraciones de trabajo para reutilizarlas en tus cálculos.
                    </p>
                </div>

                {!isFormOpen && (
                    <Button variant="primary" onClick={handleCreate} className="px-4 py-2.5 text-sm font-medium"    >
                        <FilePlus2 size={16} className="mr-2 inline" />
                        Nueva plantilla
                    </Button>
                )}
            </header>

            {isFormOpen && (
                <TemplateForm
                    initialData={editingTemplate}
                    onSubmit={handleSubmit}
                    onCancel={handleCancel}
                />
            )}

            {!isFormOpen && (
                <>
                    <div className="flex items-center justify-between">
                        <h2 className="text-base font-semibold text-white">
                            Tus plantillas
                        </h2>

                        <span className="text-sm text-zinc-400">
                            {templates.length}{" "}
                            {templates.length === 1 ? "plantilla" : "plantillas"}
                        </span>
                    </div>

                    <TemplateList
                        templates={templates}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                </>
            )}
        </div>
    )
}
