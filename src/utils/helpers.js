/**
 * helpers.js — general utility functions
 * Add shared helpers here as the app grows.
 */

/**
 * Format a streak count with a label.
 * e.g. formatStreak(7) → "7-day streak"
 */
export function formatStreak(days) {
  return `${days}-day streak`
}

/**
 * Truncate a string to maxLength characters, adding "…" if needed.
 */
export function truncate(str, maxLength = 80) {
  if (str.length <= maxLength) return str
  return str.slice(0, maxLength).trimEnd() + '…'
}

/**
 * Returns a greeting based on the current hour.
 */
export function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}
