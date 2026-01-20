import { ForwardRefExoticComponent, JSX, RefAttributes } from "react";
import { BasePlace, CATEGORY, CategoryPlace } from "./types";
import { Church, LucideProps } from "lucide-react";

export const extendWithCategory = (
    data: BasePlace[],
    category: CATEGORY,
): CategoryPlace[] => data.map((item) => ({ ...item, category }));

export const randomUUID = () => crypto.randomUUID();

export interface CatagoryInterface {
    category: CATEGORY;
    title: string;
    color?: string;
    icon?: ForwardRefExoticComponent<
        Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
    >;
}

export const categories: CatagoryInterface[] = [
    {
        category: CATEGORY.SYNAGOGUE,
        title: "Synagoga",
        color: "gray-600",
        icon: Church,
    },
    {
        category: CATEGORY.SYNAGOGUE_DEFUNCT,
        title: "Bývalá nebo zaniklá synagoga",
        color: "gray-400",
    },
    {
        category: CATEGORY.CEMETERY,
        title: "Hřbitov",
        color: "amber-600",
    },
    {
        category: CATEGORY.CEREMONIAL_HALL,
        title: "Obřadní síň",
        color: "pink-700",
    },
    {
        category: CATEGORY.OTHER,
        title: "Ostatní",
        color: "blue-700",
    },
];
