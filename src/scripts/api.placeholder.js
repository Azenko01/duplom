/**
 * Future integration layer — swap implementations without touching UI.
 * Example: OpenAI, custom inference API, or Netlify Functions.
 */

export async function analyzeSkinWithApi(payload) {
  void payload;
  throw new Error('Not wired — replace with fetch("/api/analyze")');
}

export async function chatWithApi(messages) {
  void messages;
  throw new Error('Not wired — replace with fetch("/api/chat")');
}
