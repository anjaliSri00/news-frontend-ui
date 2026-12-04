// 2. Create lib/format.ts  — full arrays, no "..." placeholders
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const MONTHS_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

/**
 * Handles BOTH:
 *   - "2026-10-20"                     (date-only, UTC midnight)
 *   - "2026-10-20T00:00:00.000Z"       (full ISO from your API)
 */
export function parseDate(value: string): Date {
  return new Date(value);
}

export function formatDateRange(start: string, end?: string): string {
  const s = parseDate(start);
  if (!end) {
    return `${MONTHS[s.getUTCMonth()]} ${s.getUTCDate()}, ${s.getUTCFullYear()}`;
  }
  const e = parseDate(end);
  const sameMonth =
    s.getUTCMonth() === e.getUTCMonth() &&
    s.getUTCFullYear() === e.getUTCFullYear();
  if (sameMonth) {
    return `${MONTHS[s.getUTCMonth()]} ${s.getUTCDate()} — ${e.getUTCDate()}, ${e.getUTCFullYear()}`;
  }
  return `${MONTHS[s.getUTCMonth()]} ${s.getUTCDate()} — ${MONTHS[e.getUTCMonth()]} ${e.getUTCDate()}, ${e.getUTCFullYear()}`;
}

export function monthShort(value: string): string {
  return MONTHS_SHORT[parseDate(value).getUTCMonth()];
}

export function dayOfMonth(value: string): string {
  return String(parseDate(value).getUTCDate()).padStart(2, '0');
}

export function monthYear(value: string): string {
  const d = parseDate(value);
  return `${MONTHS_SHORT[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}