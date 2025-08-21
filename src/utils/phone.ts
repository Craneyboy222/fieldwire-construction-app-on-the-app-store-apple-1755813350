/* Phone utilities */

import phone from 'phone';

export function formatPhoneNumber(number: string, country: string = 'US'): string {
  const [formattedNumber] = phone(number, { country });
  return formattedNumber || '';
}

export function isValidPhoneNumber(number: string, country: string = 'US'): boolean {
  const [formattedNumber] = phone(number, { country });
  return !!formattedNumber;
}
