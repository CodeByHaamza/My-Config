// Nombres et prix dans la langue du site ('fr-FR' devient 'en-GB' à la compilation).
const LOCALE = 'fr-FR';

export const decimal = (value, digits) =>
  value.toLocaleString(LOCALE, { minimumFractionDigits: digits, maximumFractionDigits: digits });
export const rounded = (value, digits = 0) =>
  value.toLocaleString(LOCALE, { maximumFractionDigits: digits });
export const euros = (value) =>
  value.toLocaleString(LOCALE, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
// « Pirate Night City » au milieu d'une phrase : « pirate Night City ». « AAA » reste.
export const inSentence = (text) => text.replace(/^\p{Lu}(?!\p{Lu})/u, (c) => c.toLowerCase());
