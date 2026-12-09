import { z } from 'zod';
import { ZONES } from '../data/zones';
import { LOAD_QUANTITY_OPTIONS } from '../data/partnerships';

const VALID_ZONES = ZONES.map((z) => z.formValue);
const VALID_QUANTITIES = LOAD_QUANTITY_OPTIONS.map((q) => q.value);

/**
 * Normalizes an Indian phone number string to 10 digits if valid, or returns null.
 */
export function normalizeIndianPhone(raw) {
  const digitsOnly = String(raw || '').replace(/[\s\-().+]/g, '');
  if (/^91[6-9]\d{9}$/.test(digitsOnly)) {
    return digitsOnly.slice(2);
  }
  if (/^0[6-9]\d{9}$/.test(digitsOnly)) {
    return digitsOnly.slice(1);
  }
  if (/^[6-9]\d{9}$/.test(digitsOnly)) {
    return digitsOnly;
  }
  return null;
}

export const bookingSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(80, 'Name must be under 80 characters.'),
  phone: z
    .string()
    .trim()
    .min(1, 'Phone or WhatsApp number is required.')
    .refine(
      (val) => normalizeIndianPhone(val) !== null,
      'Enter a valid 10-digit Indian mobile number (e.g. +91 63806 49577).'
    ),
  zone: z.enum(VALID_ZONES, {
    errorMap: () => ({ message: 'Please select your Tamil Nadu distribution zone.' }),
  }),
  loadQuantity: z.enum(VALID_QUANTITIES, {
    errorMap: () => ({ message: 'Please select your required load quantity.' }),
  }),
});
