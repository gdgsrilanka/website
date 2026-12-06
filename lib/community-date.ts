const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;
const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function dateParts(value: string) {
  const match = ISO_DATE.exec(value);
  if (!match) return null;
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  return { year: match[1], month, day };
}

/** Formats a location-agnostic calendar date without turning it into a Date instant. */
export function formatCommunityDate(value: string) {
  const parts = dateParts(value);
  return parts ? `${parts.day} ${MONTHS[parts.month - 1]} ${parts.year}` : value;
}

export function formatCommunityDateRange(start: string, end: string) {
  const a = dateParts(start);
  const b = dateParts(end);
  if (!a || !b) return start === end ? start : `${start} – ${end}`;
  if (start === end) return formatCommunityDate(start);
  if (a.year === b.year && a.month === b.month)
    return `${a.day}–${b.day} ${MONTHS[a.month - 1]} ${a.year}`;
  if (a.year === b.year)
    return `${a.day} ${MONTHS[a.month - 1]} – ${b.day} ${MONTHS[b.month - 1]} ${a.year}`;
  return `${formatCommunityDate(start)} – ${formatCommunityDate(end)}`;
}
