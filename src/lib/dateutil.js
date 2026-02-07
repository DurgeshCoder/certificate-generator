const MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/**
 * Pad a number to two digits (1 -> "01", 12 -> "12").
 * Internal helper used by formatUTCDate.
 * @param {number} n
 * @returns {string}
 */
function _pad2(n) {
  const s = String(Math.trunc(n));
  return s.length === 1 ? "0" + s : s;
}

/**
 * Parse input (Date | number | string) and return UTC date parts.
 * Throws TypeError on invalid date.
 * @param {Date|number|string} input
 * @returns {{ day: number, month: number, year: number }}
 */
function toUTCDateParts(input) {
  const d = input instanceof Date ? input : new Date(input);
  const t = d.getTime();
  if (!Number.isFinite(t)) {
    throw new TypeError("Invalid date");
  }

  return {
    day: d.getUTCDate(),
    month: d.getUTCMonth() + 1,
    year: d.getUTCFullYear(),
  };
}

/**
 * Format a UTC date as a string.
 * Default: "DD-MM-YYYY".
 * @param {Date|number|string} input
 * @param {{ order?: 'DMY'|'YMD', sep?: string, zeroPad?: boolean, format?: string }} [opts]
 *   - format: optional token string (tokens: DD, D, MM, M, MMM, YYYY, YY).
 * @returns {string}
 * @throws {TypeError} on invalid date
 */
export function formatUTCDate(input, opts = {}) {
  const { order = "DMY", sep = "-", zeroPad = true, format } = opts;
  const { day, month, year } = toUTCDateParts(input);

  const DD = _pad2(day); // always zero-padded two-digit day
  const D = String(day); // non-padded day
  const MM = _pad2(month); // always zero-padded two-digit month
  const M = String(month); // non-padded month
  const MMM = MONTH_SHORT[month - 1];
  const YYYY = String(year);
  const YY = YYYY.slice(-2);

  if (typeof format === "string") {
    return format.replace(/DD|D|MMM|MM|M|YYYY|YY/g, (tok) => {
      switch (tok) {
        case "DD":
          return DD;
        case "D":
          return D;
        case "MM":
          return MM;
        case "M":
          return M;
        case "MMM":
          return MMM;
        case "YYYY":
          return YYYY;
        case "YY":
          return YY;
      }
    });
  }

  // backward-compatible behavior
  const dd = zeroPad ? DD : D;
  const mm = zeroPad ? MM : M;

  if (order === "YMD") return [YYYY, mm, dd].join(sep);
  return [dd, mm, YYYY].join(sep);
}
