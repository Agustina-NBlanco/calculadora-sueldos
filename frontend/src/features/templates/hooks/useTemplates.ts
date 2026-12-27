"use client"

import { useState } from "react"
import type { SalaryTemplate } from "../types/template"
import { mockTemplates } from "../data/mockTemplates"

export default function useTemplates() {
    const [templates, setTemplates] = useState<SalaryTemplate[]>(mockTemplates)

    const addTemplate = (template: Omit<SalaryTemplate, "id" | "createdAt" | "updatedAt">) => {
        const now = new Date().toISOString()

        const newTemplate: SalaryTemplate = {
            ...template,
            id: crypto.randomUUID(),
            createdAt: now,
            updatedAt: now,
        }

        setTemplates((current) => [...current, newTemplate])
    }

    const updateTemplate = (id: string, data: Omit<SalaryTemplate, "id" | "createdAt" | "updatedAt">) => {
        setTemplates((current) =>
            current.map((template) =>
                template.id === id
                    ? {
                        ...template,
                        ...data,
                        updatedAt: new Date().toISOString(),
                    }
                    : template
            )
        )
    }

    const removeTemplate = (id: string) => {
        setTemplates((current) =>
            current.filter((template) => template.id !== id)
        )
    }

    return {
        templates,
        addTemplate,
        updateTemplate,
        removeTemplate,
    }
}
