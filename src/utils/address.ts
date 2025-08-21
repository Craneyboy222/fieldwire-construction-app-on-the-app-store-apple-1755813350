/* Address utilities */

export interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export function formatAddress(address: Address): string {
  return `${address.street}, ${address.city}, ${address.state} ${address.zip}, ${address.country}`;
}

export function isValidZip(zip: string): boolean {
  return /^\d{5}(-\d{4})?$/.test(zip);
}
