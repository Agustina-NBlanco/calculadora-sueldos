"use client";

import { Plus, Percent } from "lucide-react";
import Card from "@/components/ui/Card";
import CardHeader from "@/components/ui/CardHeader";
import Button from "@/components/ui/Button";
import type { Discount } from "@/types/calculator";
import DiscountItem from "./discounts/DiscountsItem";

type EditableDiscountField = "name" | "value" | "type";

interface DiscountsCardProps {
    discounts: Discount[];
    onAddDiscount: () => void;
    onRemoveDiscount: (id: string) => void;
    onUpdateDiscount: (id: string, field: EditableDiscountField, value: string) => void;
}

export default function DiscountsCard({
    discounts,
    onAddDiscount,
    onRemoveDiscount,
    onUpdateDiscount,
}: DiscountsCardProps) {
    const hasManyDiscounts = discounts.length > 2;

    return (
        <Card
            className={`flex flex-col ${hasManyDiscounts
                ? "h-[430px] xl:h-[390px]"
                : "h-auto"
                }`}
        >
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
    );
}
