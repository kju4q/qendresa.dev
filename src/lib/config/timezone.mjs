// The site's own timezone. The contribution graph's "today" and the commit
// buckets in scripts/commits.mjs both use it, so neither depends on the
// timezone of the machine that builds or serves the site (Vercel reserves TZ).
// Plain .mjs so the node script and the TypeScript app can both import it.
export const SITE_TIMEZONE = "Europe/Belgrade";

const dayFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: SITE_TIMEZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/**
 * The calendar date of an instant in SITE_TIMEZONE, as "YYYY-MM-DD".
 * @param {Date} date
 * @returns {string}
 */
export function siteDayKey(date) {
  return dayFormat.format(date);
}
