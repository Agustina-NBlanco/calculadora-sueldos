import { Mail, UserRound, Pencil, X, Check } from "lucide-react";
import Card from "@/components/ui/Card";
import CardHeader from "@/components/ui/CardHeader";
import Button from "@/components/ui/Button";

interface User {
    name: string;
    email: string;
}

interface ProfileInfoCardProps {
    formValues: User;
    isEditing: boolean;
    onEdit: () => void;
    onCancel: () => void;
    onSave: () => void;
    onUpdateField: (field: keyof User, value: string) => void;
}

export default function ProfileInfoCard({
    formValues,
    isEditing,
    onEdit,
    onCancel,
    onSave,
    onUpdateField,
}: ProfileInfoCardProps) {
    return (
        <Card>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <CardHeader
                    icon={<UserRound size={19} />}
                    title="Información personal"
                    description="Datos asociados a tu cuenta."
                />

                {!isEditing && (
                    <Button
                        type="button"
                        variant="secondary"
                        onClick={onEdit}
                        className="inline-flex w-full items-center justify-center gap-2 sm:w-auto"
                    >
                        <Pencil size={16} />
                        Editar perfil
                    </Button>
                )}
            </div>

            <div className="mt-5 space-y-5">
                <div>
                    <label
                        htmlFor="profile-name"
                        className="mb-2 block text-sm font-medium text-zinc-300"
                    >
                        Nombre
                    </label>

                    <div
                        className={`flex items-center gap-3 rounded-lg border px-3 transition ${isEditing
                                ? "border-white/10 bg-[#080d18] focus-within:border-violet-500"
                                : "border-white/5 bg-[#080d18]/60"
                            }`}
                    >
                        <UserRound
                            size={18}
                            className="shrink-0 text-zinc-500"
                        />

                        <input
                            id="profile-name"
                            value={formValues.name}
                            disabled={!isEditing}
                            onChange={(event) =>
                                onUpdateField("name", event.target.value)
                            }
                            className="min-w-0 flex-1 bg-transparent py-3 text-sm text-white outline-none disabled:cursor-default disabled:text-zinc-400"
                        />
                    </div>
                </div>

                <div>
                    <label
                        htmlFor="profile-email"
                        className="mb-2 block text-sm font-medium text-zinc-300"
                    >
                        Correo electrónico
                    </label>

                    <div
                        className={`flex items-center gap-3 rounded-lg border px-3 transition ${isEditing
                                ? "border-white/10 bg-[#080d18] focus-within:border-violet-500"
                                : "border-white/5 bg-[#080d18]/60"
                            }`}
                    >
                        <Mail
                            size={18}
                            className="shrink-0 text-zinc-500"
                        />

                        <input
                            id="profile-email"
                            type="email"
                            value={formValues.email}
                            disabled={!isEditing}
                            onChange={(event) =>
                                onUpdateField("email", event.target.value)
                            }
                            className="min-w-0 flex-1 bg-transparent py-3 text-sm text-white outline-none disabled:cursor-default disabled:text-zinc-400"
                        />
                    </div>
                </div>
            </div>

            {isEditing && (
                <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                    <Button
                        type="button"
                        variant="secondary"
                        onClick={onCancel}
                        className="inline-flex w-full items-center justify-center gap-2 sm:w-auto"
                    >
                        <X size={16} />
                        Cancelar
                    </Button>

                    <Button
                        type="button"
                        onClick={onSave}
                        disabled={
                            !formValues.name.trim() ||
                            !formValues.email.trim()
                        }
                        className="inline-flex w-full items-center justify-center gap-2 sm:w-auto"
                    >
                        <Check size={16} />
                        Guardar cambios
                    </Button>
                </div>
            )}
        </Card>
    );
}
