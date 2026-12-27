import Input from "@/components/ui/Input";

interface FormFieldProps {
    id: string;
    name: string;
    label: string;
    type?: "text" | "email";
    value: string;
    placeholder: string;
    error?: string;
    autoComplete?: string;
    onChange: (value: string) => void;
}

export default function FormField({
    id,
    name,
    label,
    type = "text",
    value,
    placeholder,
    error,
    autoComplete = "off",
    onChange,
}: FormFieldProps) {
    return (
        <div>
            <label
                htmlFor={id}
                className="mb-2 block text-sm font-medium text-gray-300"
            >
                {label}
            </label>

            <Input
                id={id}
                name={name}
                type={type}
                placeholder={placeholder}
                autoComplete={autoComplete}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                aria-invalid={!!error}
                aria-describedby={error ? `${id}-error` : undefined}
                className={`w-full ${error ? "border-red-500 focus:border-red-500" : ""
                    }`}
            />

            {error && (
                <p id={`${id}-error`} className="mt-1.5 text-sm text-red-400" role="alert">
                    {error}
                </p>
            )}
        </div>
    );
}
