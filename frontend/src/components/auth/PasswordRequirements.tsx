import { Check, Circle } from "lucide-react";
import type { PasswordRequirement } from "@/features/auth/types/register.types";

interface PasswordRequirementsProps {
    requirements: PasswordRequirement[];
}

export default function PasswordRequirements({ requirements }: PasswordRequirementsProps) {
    return (
        <ul
            id="password-requirements"
            className="mt-3 space-y-2"
            aria-label="Requisitos de contraseña"
        >
            {requirements.map((requirement) => (
                <li
                    key={requirement.id}
                    className={`flex items-center gap-2 text-xs transition-colors ${requirement.valid
                        ? "text-emerald-400"
                        : "text-gray-500"
                        }`}
                >
                    {requirement.valid ? (
                        <Check size={15} className="shrink-0" aria-hidden="true" />
                    ) : (
                        <Circle size={13} className="shrink-0" aria-hidden="true" />
                    )}

                    <span>{requirement.label}</span>
                </li>
            ))}
        </ul>
    );
}