const QUOTES = /["«»]/g;
const LEGAL_FORM = /^(ТОО|TOO|ИП|IP|АО|AO)\s+/i;
const DOMAIN = /\.(com|kz|ru)(\/\w+)?$/i;
const WORD_START = /(^|[\s\-.*/_])(\S)/g;

export function prettyMerchantName(merchant: string): string {
  const name = merchant.replace(QUOTES, '').replace(LEGAL_FORM, '').replace(DOMAIN, '').trim();
  const shouting = name === name.toUpperCase() && /[A-ZА-Я]/.test(name);
  if (!shouting) return name;
  return name
    .toLowerCase()
    .replace(WORD_START, (_, gap: string, letter: string) => gap + letter.toUpperCase());
}
