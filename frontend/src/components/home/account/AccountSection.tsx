import { CheckCircle2, BookmarkCheck, History, Layers } from "lucide-react";

const benefits = [
    {
        icon: <BookmarkCheck size={18} />,
        label: "Guardá tus cálculos",
    },
    {
        icon: <Layers size={18} />,
        label: "Reutilizá tus plantillas",
    },
    {
        icon: <History size={18} />,
        label: "Accedé a tu historial",
    },
];

export default function AccountSection() {
    return (
        <section
            id="acerca"
            className="px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
        >
            <div className="mx-auto max-w-7xl">
                <div className="relative overflow-hidden rounded-3xl border border-violet-400/20 bg-[#0d1422] p-8 sm:p-10 lg:p-14">
                    <div className="pointer-events-none absolute -top-32 -right-32 h-80 w-80 rounded-full bg-violet-600/10 blur-[100px] md:hidden lg:block" />
                    <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
                        <div>
                            <span className="inline-flex rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1.5 text-xs font-semibold tracking-wider text-violet-300">
                                TU CUENTA, A TU RITMO
                            </span>

                            <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                                Tus cálculos, siempre a mano.
                            </h2>

                            <p className="mt-5 max-w-lg text-base leading-relaxed text-gray-400">
                                Podés utilizar la calculadora para organizar tus
                                horas y estimar tu sueldo. Al crear una cuenta,
                                también vas a poder guardar tus resultados y
                                reutilizar tus configuraciones cuando quieras.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-[#080d18]/70 p-6 sm:p-8">
                            <h3 className="mb-6 text-lg font-semibold text-white">
                                Con tu cuenta podés:
                            </h3>

                            <div className="space-y-5">
                                {benefits.map((benefit) => (
                                    <div
                                        key={benefit.label}
                                        className="flex items-center gap-3"
                                    >
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-violet-400/20 bg-violet-400/10 text-violet-400">
                                            {benefit.icon}
                                        </div>

                                        <span className="text-sm text-gray-300">
                                            {benefit.label}
                                        </span>

                                        <CheckCircle2
                                            size={18}
                                            className="ml-auto shrink-0 text-violet-400"
                                        />
                                    </div>
                                ))}
                            </div>

                            <p className="mt-7 border-t border-white/10 pt-5 text-sm text-gray-500">
                                Accedé a tus cálculos y configuraciones desde
                                tu cuenta cuando lo necesites.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
