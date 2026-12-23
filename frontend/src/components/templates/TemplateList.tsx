import { FileText } from "lucide-react"
import type { SalaryTemplate } from "@/features/templates/types/template"
import TemplateItem from "./TemplateItem"

interface TemplateListProps {
    templates: SalaryTemplate[]
    onEdit: (template: SalaryTemplate) => void
    onDelete: (id: string) => void
}

export default function TemplateList({ templates, onEdit, onDelete, }: TemplateListProps) {
    if (templates.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-[#0d1422] px-6 py-12 text-center">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                    <FileText size={22} />
                </div>

                <h3 className="text-sm font-semibold text-white">
                    Todavía no tenés plantillas
                </h3>

                <p className="mt-2 max-w-sm text-xs leading-5 text-zinc-500">
                    Creá tu primera plantilla para guardar tus tarifas y configuración
                    de trabajo.
                </p>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            {templates.map((template) => (
                <TemplateItem
                    key={template.id}
                    template={template}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </div>
    )
}
