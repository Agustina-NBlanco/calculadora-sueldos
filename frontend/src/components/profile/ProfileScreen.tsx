"use client";

import { useState } from "react";
import ChangePasswordForm from "./ChangePasswordForm";
import ProfileSummary from "./sections/ProfileSummary";
import ProfileInfoCard from "./sections/ProfileInfoCard";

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

                <ProfileSummary
                    name={user.name}
                    email={user.email}
                />

                <ProfileInfoCard
                    formValues={formValues}
                    isEditing={isEditing}
                    onEdit={handleEdit}
                    onCancel={handleCancel}
                    onSave={handleSave}
                    onUpdateField={updateField}
                />

                <ChangePasswordForm />
            </div>
        </div>
    );
}
