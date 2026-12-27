import { CircleHelp, ClipboardList, FileText, Plus } from "lucide-react";

export const navigationItems = [
    {
        label: "Nuevo cálculo",
        href: "/calculator",
        icon: Plus,
    },
    {
        label: "Mis cálculos",
        href: "/calculations",
        icon: ClipboardList,
    },
    {
        label: "Plantillas",
        href: "/templates",
        icon: FileText,
    },
    {
        label: "Acerca de",
        href: "/about",
        icon: CircleHelp,
    },
];