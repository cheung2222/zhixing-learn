export function cn(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}

export function formatPrice(n: number): string {
  return n === 0 ? "¥0" : `¥${n}`;
}
