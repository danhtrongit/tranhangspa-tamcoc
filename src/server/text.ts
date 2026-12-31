/** Trim, drop control characters. Line breaks survive only when `multiline`. */
export function cleanText(value: unknown, multiline = false): string {
  if (typeof value !== "string") return "";
  const text = value.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000B-\u001F\u007F\u2028-\u202E\u2066-\u2069]/g, " ");
  return (multiline ? text : text.replace(/\n/g, " ")).trim();
}

/** "Trần Hằng +84 349" -> "tranhang84349", so search ignores accents, case, spaces and punctuation. */
export function searchKey(text: string): string {
  return text.normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/gi, "d").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}

/**
 * Phone number in international digits for wa.me, or null when the country cannot be known.
 * Never guesses: a US "415 555 2671" would open a chat with a stranger in Switzerland (+41).
 */
export function internationalPhone(contact: string, locale: string): string | null {
  const text = contact.replace(/\(0\)/g, "").trim();
  if (!/^[+\d\s().\-/]+$/.test(text)) return null;
  const digits = text.replace(/\D/g, "");
  let phone: string;
  if (/^\(?\+/.test(text) || /^84\d{9}$/.test(digits)) phone = digits;
  else if (digits.startsWith("00")) phone = digits.slice(2);
  else if (digits.startsWith("0") && locale === "vi") phone = `84${digits.slice(1)}`;
  else return null;
  return /^[1-9]\d{7,14}$/.test(phone) ? phone : null;
}
