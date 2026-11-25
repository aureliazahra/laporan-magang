import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Gabungkan class dengan aman: class Tailwind yang bertabrakan akan menang terakhir. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
