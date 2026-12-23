"use client"

import { Plus, Trash2, Percent, DollarSign } from "lucide-react"
import Card from "@/components/ui/Card"
import CardHeader from "@/components/ui/CardHeader"
import Button from "@/components/ui/Button"
import Input from "@/components/ui/Input"
import Select from "@/components/ui/Select"
import { Discount } from "@/types/calculator"


type EditableDiscountField = "name" | "value" | "type";

interface DiscountItemProps {
    discount: Discount;
    onRemove: (id: string) => void;
    onUpdate: (id: string, field: EditableDiscountField, value: string) => void;
}

interface DiscountsCardProps {
    discounts: Discount[];
    onAddDiscount: () => void;
    onRemoveDiscount: (id: string) => void;
    onUpdateDiscount: (id: string, field: EditableDiscountField, value: string) => void;
}

function DiscountItem({ discount, onRemove, onUpdate, }: DiscountItemProps) {

    const normalizedValue = discount.value.replace(",", ".")
    const numericValue = Number(normalizedValue)

    const hasEmptyName = discount.name.trim() === ""
    const hasEmptyValue = normalizedValue.trim() === ""
    const hasInvalidValue = !hasEmptyValue && (!Number.isFinite(numericValue) || numericValue < 0 ||
        (discount.type === "percentage" && numericValue > 100))

    let validationMessage = ""

    if (hasEmptyName) {
        validationMessage = "Ingresá un nombre para el descuento."
    } else if (hasEmptyValue) {
        validationMessage = "Ingresá el valor del descuento."
    } else if (hasInvalidValue) {
        validationMessage =
            discount.type === "percentage"
                ? "Ingresá un porcentaje entre 0 y 100."
                : "Ingresá un importe válido."
    }


    return (
        <div className="rounded-lg border border-white/10 bg-[#080d18] p-3">
            <div className="mb-3 flex items-center justify-between gap-2">
                <Input
                    type="text"
                    value={discount.name}
                    onChange={(event) =>
                        onUpdate(
                            discount.id,
                            "name",
                            event.target.value
                        )
                    }
                    className="min-w-0 flex-1 border-transparent bg-transparent px-0 py-1 font-medium focus:border-transparent"
                    placeholder="Nombre del descuento"
                    aria-label="Nombre del descuento"
                    aria-invalid={hasEmptyName}
                />

                <Button
                    type="button"
                    variant="danger"
                    onClick={() => onRemove(discount.id)}
                    className="flex h-8 w-8 shrink-0 items-center justify-center p-0"
                    aria-label={`Eliminar ${discount.name}`}
                >
                    <Trash2 className="size-[18px] shrink-0" />
                </Button>
            </div>

            <div className="grid grid-cols-[1fr_90px] gap-2">
                <div className="relative">
                    {discount.type === "fixed_amount" && (
                        <DollarSign
                            size={15}
                            aria-hidden="true"
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
                        />
                    )}

                    <Input
                        type="text"
                        inputMode="decimal"
                        value={discount.value}
                        onChange={(event) => {
                            const value = event.target.value.replace(",", ".")

                            if (!/^\d*\.?\d*$/.test(value)) {
                                return
                            }

                            onUpdate(discount.id, "value", value)
                        }}
                        className={
                            discount.type === "fixed_amount"
                                ? "w-full pl-8 pr-3"
                                : "w-full pl-3 pr-8"
                        }
                        placeholder="0"
                        aria-label={`Valor de ${discount.name}`}
                        aria-invalid={hasEmptyValue || hasInvalidValue}
                    />

                    {discount.type === "percentage" && (
                        <Percent
                            size={15}
                            aria-hidden="true"
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500"
                        />
                    )}
                </div>

                <Select value={discount.type} onChange={(event) => onUpdate(
                    discount.id,
                    "type",
                    event.target.value
                )}
                    className="w-full px-2"
                    aria-label={`Tipo de ${discount.name}`}
                >
                    <option value="percentage">%</option>
                    <option value="fixed_amount">$</option>
                </Select>
            </div>

            {validationMessage && (
                <p className="mt-2 text-sm leading-5 text-amber-300" role="status">
                    {validationMessage}
                </p>
            )}
        </div>
    )
}

export default function DiscountsCard({
    discounts,
    onAddDiscount,
    onRemoveDiscount,
    onUpdateDiscount,
}: DiscountsCardProps) {
    const hasManyDiscounts = discounts.length > 2;

    return (
        <Card className={`flex flex-col ${hasManyDiscounts ? "h-[430px] xl:h-[390px]" : "h-auto"}`}>
            <CardHeader
                icon={<Percent size={19} />}
                title="Descuentos"
                description="Agregá los descuentos que se aplicarán al total."
            />

            <div
                className={`min-h-0 pr-1 ${hasManyDiscounts
                        ? "flex-1 overflow-y-auto [scrollbar-gutter:stable]"
                        : "overflow-visible"
                    }`}
            >
                {discounts.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-white/10 px-4 py-6 text-center">
                        <p className="text-sm text-zinc-300">
                            Todavía no agregaste ningún descuento.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {discounts.map((discount) => (
                            <DiscountItem
                                key={discount.id}
                                discount={discount}
                                onRemove={onRemoveDiscount}
                                onUpdate={onUpdateDiscount}
                            />
                        ))}
                    </div>
                )}
            </div>

            <Button
                type="button"
                variant="ghost"
                onClick={onAddDiscount}
                className="mt-4 flex shrink-0 items-center gap-2 px-0 text-sm font-semibold text-violet-300 hover:bg-transparent hover:text-violet-200"
            >
                <Plus size={17} />
                Agregar descuento
            </Button>
        </Card>
    )
}