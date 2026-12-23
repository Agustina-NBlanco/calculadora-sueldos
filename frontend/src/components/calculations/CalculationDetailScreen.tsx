
"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import Card from "@/components/ui/Card"
import CalculationDetail from "@/components/calculations/CalculationDetail"
import { mockCalculations } from "@/features/calculations/data/mockCalculations"

export default function CalculationDetailScreen() {
    const params = useParams<{ id: string }>()

    const calculation = mockCalculations.find(
        (item) => item.id === params.id
    )

    return (
        <div className="min-h-screen p-6 lg:p-8">
            <div className="mx-auto max-w-[1600px]">
                <Link
                    href="/calculations"
                    className="mb-6 inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
                >
                    <ArrowLeft size={16} />
                    Volver a mis cálculos
                </Link>

                {!calculation ? (
                    <Card className="flex flex-col items-center py-12 text-center">
                        <h1 className="text-lg font-semibold text-white">
                            Cálculo no encontrado
                        </h1>

                        <p className="mt-2 text-sm text-zinc-400">
                            El cálculo que buscás no existe o ya no está disponible.
                        </p>
                    </Card>
                ) : (
                    <CalculationDetail calculation={calculation} />
                )}
            </div>
        </div>
    )
}
