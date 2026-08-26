import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Merge Tailwind class strings, letting later classes win conflicts. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * True when a string is still an unfilled [TOKEN] placeholder.
 * Components use this to decide whether a value is safe to render as a real
 * link or number, or whether it should be shown as plain unlinked text.
 */
export function isToken(value: string | null | undefined): boolean {
  if (!value) return false;
  return /^\[.*\]$/.test(value.trim());
}

/**
 * Format an ISO date (YYYY-MM-DD) as '18 October 2025'.
 * Returns the input unchanged if it is not a parseable date, so a placeholder
 * never turns into 'Invalid Date' on the page.
 */
export function formatDate(iso: string | null): string {
  if (!iso) return '';
  const date = new Date(iso + 'T00:00:00');
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

/**
 * Format a start and end date as a single range, collapsing to one date when
 * there is no end date. '6 September 2025 to 7 September 2025'.
 */
export function formatDateRange(start: string, end: string | null): string {
  const from = formatDate(start);
  if (!end || end === start) return from;
  return from + ' to ' + formatDate(end);
}

/** Ordinal suffix for winner positions: 1st, 2nd, 3rd, 4th. */
export function ordinal(position: number): string {
  const remainderTen = position % 10;
  const remainderHundred = position % 100;
  if (remainderTen === 1 && remainderHundred !== 11) return position + 'st';
  if (remainderTen === 2 && remainderHundred !== 12) return position + 'nd';
  if (remainderTen === 3 && remainderHundred !== 13) return position + 'rd';
  return position + 'th';
}
