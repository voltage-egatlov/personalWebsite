/**
 * Parse a frontmatter date ("YYYY-MM-DD") as a calendar date.
 *
 * `new Date("2024-05-15")` is read as UTC midnight, so in any US time zone
 * it lands on the previous day (and on Jan 1 dates, the previous year).
 * Non-padded strings like "2022-9-20" are also Invalid Date in Safari.
 * Building the Date from its parts avoids both, and gives the same result
 * on the server and in the browser, so it can't cause hydration mismatches.
 */
export function parseProjectDate(value: string): Date {
    const match = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(value);
    if (match) {
        return new Date(
            Number(match[1]),
            Number(match[2]) - 1,
            Number(match[3]),
        );
    }
    return new Date(value);
}
