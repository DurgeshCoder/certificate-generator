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

export function formatDate(input) {
  const date = new Date(input);

  if (isNaN(date.getTime())) {
    throw new TypeError("Invalid date");
  }

  const day = date.getDate(); // local day
  const month = date.getMonth(); // 0–11
  const year = date.getFullYear(); // local year

  return `${day} ${MONTH_SHORT[month]} ${year}`;
}
