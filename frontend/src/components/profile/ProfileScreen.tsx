"use client";

import { useState } from "react";
import { Mail, UserRound, Pencil, X, Check } from "lucide-react";

import Card from "@/components/ui/Card";
import CardHeader from "@/components/ui/CardHeader";
import Button from "@/components/ui/Button";
import ChangePasswordForm from "./ChangePasswordForm";

interface User {
    name: string;
    email: string;
}

export default function ProfileScreen() {
    const [user, setUser] = useState<User>({
        name: "Usuario",
        email: "usuario@email.com",
    });

    const [formValues, setFormValues] = useState(user);
    const [isEditing, setIsEditing] = useState(false);

    const handleEdit = () => {
        setFormValues(user);
        setIsEditing(true);
    };

    const handleCancel = () => {
        setFormValues(user);
        setIsEditing(false);
    };

    const handleSave = () => {
        setUser(formValues);
        setIsEditing(false);
    };

    const updateField = (field: keyof User, value: string) => {
        setFormValues((current) => ({
            ...current,
            [field]: value,
        }));
    };

    const initial = user.name.trim().charAt(0).toUpperCase() || "U";

    return (
        <div className="min-h-screen p-6 lg:p-8">
            <div className="mx-auto max-w-4xl space-y-6">
                <header>
                    <h1 className="text-3xl font-semibold tracking-tight text-white">
                        Mi perfil
                    </h1>

                    <p className="mt-2 text-sm text-zinc-400">
                        Consultá y administrá la información de tu cuenta.
                    </p>
                </header>

                {/* Información del usuario */}
                <Card>
                    <div className="flex flex-col items-center gap-4 py-5 text-center sm:flex-row sm:text-left">
                        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-violet-600 text-3xl font-semibold text-white">
                            {initial}
                        </div>

                        <div>
                            <h2 className="text-xl font-semibold text-white">
                                {user.name}
                            </h2>

                            <p className="mt-1 text-sm text-zinc-400">
                                {user.email}
                            </p>
                        </div>
                    </div>
                </Card>

                {/* Información personal */}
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
                                onClick={handleEdit}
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

                            <div className={`flex items-center gap-3 rounded-lg border px-3 transition ${isEditing
                                ? "border-white/10 bg-[#080d18] focus-within:border-violet-500"
                                : "border-white/5 bg-[#080d18]/60"
                                }`}>
                                <UserRound
                                    size={18}
                                    className="shrink-0 text-zinc-500"
                                />

                                <input
                                    id="profile-name"
                                    value={formValues.name}
                                    disabled={!isEditing}
                                    onChange={(event) =>
                                        updateField("name", event.target.value)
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

                            <div className={`flex items-center gap-3 rounded-lg border px-3 transition ${isEditing
                                ? "border-white/10 bg-[#080d18] focus-within:border-violet-500"
                                : "border-white/5 bg-[#080d18]/60"
                                }`}>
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
                                        updateField("email", event.target.value)
                                    }
                                    className="min-w-0 flex-1 bg-transparent py-3 text-sm text-white outline-none disabled:cursor-default disabled:text-zinc-400"
                                />
                            </div>
                        </div>
                    </div>

                    {isEditing && (
                        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">                            <Button
                            type="button"
                            variant="secondary"
                            onClick={handleCancel}
                            className="inline-flex w-full items-center justify-center gap-2 sm:w-auto"
                        >
                            <X size={16} />
                            Cancelar
                        </Button>

                            <Button
                                type="button"
                                onClick={handleSave}
                                disabled={!formValues.name.trim() || !formValues.email.trim()}
                                className="inline-flex w-full items-center justify-center gap-2 sm:w-auto"
                            >
                                <Check size={16} />
                                Guardar cambios
                            </Button>
                        </div>
                    )}
                </Card>

                {/* Seguridad */}
                <ChangePasswordForm />
            </div>
        </div>
    );
}