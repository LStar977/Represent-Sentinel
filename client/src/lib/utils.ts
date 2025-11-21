import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatVerdict(verdict: string, simplified: boolean = false): string {
  if (!simplified) return verdict;
  
  if (verdict === 'Aligned') return 'Pass';
  if (verdict === 'At Risk') return 'Fail';
  if (verdict === 'Violating') return 'Fail';
  
  return verdict;
}
