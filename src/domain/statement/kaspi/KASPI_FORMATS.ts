export const KASPI_FORMATS = {
  date: String.raw`(\d{2}\.\d{2}\.\d{2})`,
  signedAmount: String.raw`([+-])\s*([\d\s]+,\d{2})\s*₸?`,
  unsignedAmount: String.raw`(\d[\d\s]*,\d{2})`,
} as const;
