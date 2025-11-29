import DOMPurify from 'dompurify';
import { sanitizeText, sanitizeHtml } from './sanitize';

/**
 * Security utilities for input validation and sanitization
 */

/**
 * Validate and sanitize user input
 */
export function sanitizeInput(input: string, type: 'text' | 'html' = 'text'): string {
  if (type === 'html') {
    return sanitizeHtml(input);
  }
  return sanitizeText(input);
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate password strength
 */
export function validatePassword(password: string): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (password.length < 6) {
    errors.push('Hasło musi mieć minimum 6 znaków');
  }

  if (password.length > 128) {
    errors.push('Hasło nie może mieć więcej niż 128 znaków');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Sanitize contract values before saving
 */
export function sanitizeContractValues(values: Record<string, any>): Record<string, any> {
  const sanitized: Record<string, any> = {};

  for (const [key, value] of Object.entries(values)) {
    if (typeof value === 'string') {
      sanitized[key] = sanitizeInput(value, 'text');
    } else {
      sanitized[key] = value;
    }
  }

  return sanitized;
}

/**
 * Content Security Policy headers (for server-side)
 */
export const CSP_HEADERS = {
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.tailwindcss.com https://cdnjs.cloudflare.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: https:",
    "connect-src 'self' https://*.supabase.co https://generativelanguage.googleapis.com",
  ].join('; '),
};


