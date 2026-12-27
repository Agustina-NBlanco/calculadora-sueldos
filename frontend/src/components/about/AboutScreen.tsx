import { Calculator, Info, ShieldCheck, } from "lucide-react"
import { aboutFeatures } from "@/features/about/data/aboutFeatures"
import Card from "@/components/ui/Card"
import CardHeader from "@/components/ui/CardHeader"


export default function AboutScreen() {
    return (
        <div className="min-h-screen p-6 lg:p-8">
            <div className="mx-auto max-w-[1200px] space-y-6">
                <header>
                    <h1 className="text-3xl font-semibold tracking-tight text-white">
                        Acerca de
                    </h1>

                    <p className="mt-2 text-sm text-zinc-400">
                        Conocé más sobre CalculaTuSueldo y sus funcionalidades.
                    </p>
                </header>

                <Card>
                    <div className="flex flex-col items-center gap-4 py-6 text-center">
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-600">
                            <Calculator size={32} className="text-white" />
                        </div>

                        <div>
                            <h2 className="text-2xl font-semibold text-white">
                                CalculaTuSueldo
                            </h2>

                            <p className="mt-1 text-sm text-zinc-400">
                                Tu trabajo, tu cálculo.
                            </p>
                        </div>

                        <p className="max-w-2xl text-sm leading-6 text-zinc-300">
                            Una herramienta diseñada para facilitar el cálculo de salarios,
                            permitiéndote registrar tus horas trabajadas, configurar tus
                            tarifas y obtener estimaciones de tus ingresos.
                        </p>
                    </div>
                </Card>

                <section>
                    <div className="mb-4">
                        <h2 className="text-lg font-semibold text-white">
                            ¿Qué podés hacer?
                        </h2>

                        <p className="mt-1 text-sm text-zinc-400">
                            Estas son las principales funcionalidades de la aplicación.
                        </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        {aboutFeatures.map((feature) => {
                            const Icon = feature.icon

                            return (
                                <Card key={feature.title}>
                                    <div className="flex gap-4">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                                            <Icon size={21} />
                                        </div>

                                        <div>
                                            <h3 className="text-base font-semibold text-white">
                                                {feature.title}
                                            </h3>

                                            <p className="mt-1 text-sm leading-6 text-zinc-400">
                                                {feature.description}
                                            </p>
                                        </div>
                                    </div>
                                </Card>
                            )
                        })}
                    </div>
                </section>

                <Card>
                    <CardHeader
                        icon={<ShieldCheck size={19} />}
                        title="Información importante"
                        description="Algunas consideraciones sobre los resultados."
                    />

                    <div className="flex gap-3 rounded-xl border border-violet-500/10 bg-violet-500/5 p-4">
                        <Info
                            size={19}
                            className="mt-0.5 shrink-0 text-violet-400"
                        />

                        <p className="text-sm leading-6 text-zinc-300">
                            Los resultados proporcionados por CalculaTuSueldo son
                            estimaciones basadas en los datos ingresados por el usuario.
                            No reemplazan un recibo de sueldo, una liquidación oficial
                            ni el asesoramiento de un profesional especializado.
                        </p>
                    </div>
                </Card>
            </div>
        </div>
    )
}
