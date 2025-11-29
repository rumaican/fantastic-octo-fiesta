import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind classes conditionally
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Replaces {{KEY}} placeholders in a string with values from an object.
 * Replaces newlines with <br/> for HTML rendering if desired, 
 * but here we just return the raw string for whitespace-pre logic.
 */
export function generateContractText(template: string, values: Record<string, any>): string {
  return template.replace(/{{(.*?)}}/g, (match, key) => {
    const trimmedKey = key.trim();
    const value = values[trimmedKey];
    
    // Return placeholder if value is missing/empty, otherwise return value
    if (value === undefined || value === null || value === "") {
      return `[${trimmedKey}]`;
    }
    return String(value);
  });
}

/**
 * Basic formatting for currency or dates if needed later
 */
export const formatDate = (dateStr: string) => {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString('pl-PL');
};