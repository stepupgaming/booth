// NoFaceTube UI kit: edit in nofacetube-kit/ui, then run sync.py. Local edits get overwritten.
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
