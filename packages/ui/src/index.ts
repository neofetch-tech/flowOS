import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export * from "./components/button";
export * from "./components/card";
export * from "./components/progress";
export * from "./components/badge";
