import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
// cn function from shadcn
export default function cn(...inputs: any[]) {
    return twMerge(clsx(inputs));
}