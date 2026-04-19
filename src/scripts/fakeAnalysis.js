/**
 * Simulated skin analysis for MVP. Swap `analyzeSkinInput` call for your AI API.
 * @param {string} text
 * @returns {{ waitMs: number, focusKey: string }}
 */
export function analyzeSkinInput(text) {
  const input = (text || '').toLowerCase();
  const waitMs = 1200 + Math.random() * 400;

  if (!input.trim()) {
    return { waitMs, focusKey: 'empty' };
  }

  if (/(dry|sensible|sukha|сух|sucha|dehydrat|flaky|peeling|xerosis)/i.test(input)) {
    return { waitMs, focusKey: 'hydration' };
  }

  if (/(acne|pimple|trądzik|trąd|akne|акне|blemish|breakout)/i.test(input)) {
    return { waitMs, focusKey: 'acne' };
  }

  if (/(red|rosacea|sensitive|wraż|wrażliw|почервон|чутлив|irritat|sting)/i.test(input)) {
    return { waitMs, focusKey: 'sensitive' };
  }

  if (/(aging|wrinkle|fine line|anti.?age|starszenie|старіння|lines)/i.test(input)) {
    return { waitMs, focusKey: 'aging' };
  }

  if (/(oil|oily|sebum|tłust|tlusta|жирн|матир)/i.test(input)) {
    return { waitMs, focusKey: 'oil' };
  }

  return { waitMs, focusKey: 'default' };
}
