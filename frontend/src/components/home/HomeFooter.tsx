import Link from "next/link";
import { Calculator } from "lucide-react";

const footerLinks = [
    { label: "Inicio", href: "#inicio" },
    { label: "Funcionalidades", href: "#funcionalidades" },
    { label: "Cómo funciona", href: "#como-funciona" },
    { label: "Acerca de", href: "#acerca" }
];

export default function HomeFooter() {
    return (
        <footer className="border-t border-white/10 px-5 pt-12 pb-8 sm:px-6 sm:pt-14 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
                    <div>
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-white"
                        >
                            <Calculator size={23} className="text-violet-400" />
                            CalculaTu<span className="text-violet-400">Sueldo</span>
                        </Link>

                        <p className="mt-4 max-w-xs text-base leading-relaxed text-gray-400">
                            Una forma simple de organizar tus horas trabajadas
                            y calcular cuánto deberías cobrar.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-base font-semibold text-white">
                            Navegación
                        </h3>

                        <ul className="mt-5 space-y-3">
                            {footerLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-base text-gray-400 transition-colors hover:text-violet-400"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-base font-semibold text-white">
                            Información importante
                        </h3>

                        <p className="mt-5 text-base leading-relaxed text-gray-400">
                            Los resultados proporcionados son estimaciones
                            orientativas y pueden variar según las condiciones
                            laborales, acuerdos y normativa aplicable.
                        </p>
                    </div>
                </div>

                <div className="mt-12 flex justify-center border-t border-white/10 pt-6">
                    <p className="text-center text-sm text-gray-500">
                        © {new Date().getFullYear()} CalculaTuSueldo. Todos los derechos reservados.
                    </p>
                </div>
            </div>
        </footer>
    );
}
