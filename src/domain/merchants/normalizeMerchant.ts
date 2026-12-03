const QUOTES = /["«»'`]/g;
const LEGAL_FORM = /^(тоо|too|ип|ip|ао|ao|llp)\s+/;
const DOMAIN = /\.(com|kz|ru|net|org)\b/g;
const LONG_NUMBER = /\d{4,}[\d-]*/g;
const NOT_LETTER = /[^a-zа-яёәіңғүұқөһə0-9]+/g;

export function normalizeMerchant(name: string): string {
  const lower = name.toLowerCase().replace(QUOTES, '').replace(LEGAL_FORM, '');
  return lower.replace(DOMAIN, '').replace(LONG_NUMBER, '').replace(NOT_LETTER, ' ').trim();
}
