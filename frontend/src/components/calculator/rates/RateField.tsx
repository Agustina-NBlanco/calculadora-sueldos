import Input from "@/components/ui/Input";

interface RateFieldProps {
    id: string;
    label: string;
    value: string;
    currencySymbol: string;
    currencyPadding: string;
    onChange: (value: string) => void;
}

export default function RateField({
    id,
    label,
    value,
    currencySymbol,
    currencyPadding,
    onChange,
}: RateFieldProps) {
    return (
        <div>
            <label
                htmlFor={id}
                className="mb-2 block text-sm font-medium text-zinc-300"
            >
                {label}
            </label>

            <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-base text-zinc-400">
                    {currencySymbol}
                </span>

                <Input
                    id={id}
                    type="text"
                    inputMode="decimal"
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    placeholder="0"
                    className={`w-full ${currencyPadding}`}
                    autoComplete="off"
                />
            </div>
        </div>
    );
}
