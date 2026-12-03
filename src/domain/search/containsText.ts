export function containsText(name: string, text: string): boolean {
  return name.toLowerCase().includes(text.trim().toLowerCase());
}
