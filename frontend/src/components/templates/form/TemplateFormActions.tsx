import Button from "@/components/ui/Button";

interface TemplateFormActionsProps {
    isEditing: boolean;
    onCancel: () => void;
}

export default function TemplateFormActions({ isEditing, onCancel }: TemplateFormActionsProps) {
    return (
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
            <Button
                type="button"
                onClick={onCancel}
                className="px-4 py-2.5 text-sm font-medium"
            >
                Cancelar
            </Button>

            <Button
                type="submit"
                variant="primary"
                className="px-4 py-2.5 text-sm font-medium"
            >
                {isEditing ? "Guardar cambios" : "Crear plantilla"}
            </Button>
        </div>
    );
}