/** تعداد هفته برای هر ماه در برنامه‌ریز (ساده‌شده) */
export const WEEKS_PER_MONTH = 4;

export function totalWeeksFromMonths(months: 1 | 2 | 3): number {
  return months * WEEKS_PER_MONTH;
}
