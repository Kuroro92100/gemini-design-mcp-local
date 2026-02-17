export function stripCodeFences(text: string): string {
  let result = text.trim();
  // Remove opening fence (```tsx, ```jsx, ```html, etc.)
  result = result.replace(/^```[\w]*\n?/, "");
  // Remove closing fence
  result = result.replace(/\n?```\s*$/, "");
  return result.trim();
}
