export interface CourseItem {
  title: string;
  source: string;
  date: string;
  diploma: string;
  badgeUrl?: string;
  /** ISO calendar date (YYYY-MM-DD). Valid through end of that day (UTC). */
  expiresAt?: string;
  hidden?: boolean;
}

const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * Returns true if the course has an ISO expiration date (YYYY-MM-DD)
 * that is strictly in the past relative to `referenceDate`.
 */
export function isCourseExpired(
  expiresAt?: string,
  referenceDate: Date = new Date()
): boolean {
  if (!expiresAt) return false;
  const match = ISO_DATE_RE.exec(expiresAt.trim());
  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const expirationEndUtc = Date.UTC(year, month - 1, day, 23, 59, 59, 999);

  return referenceDate.getTime() > expirationEndUtc;
}

/**
 * Returns true if a course should be rendered (neither manually hidden nor expired).
 */
export function isCourseVisible(
  course: Pick<CourseItem, 'hidden' | 'expiresAt'>,
  referenceDate: Date = new Date()
): boolean {
  return !course.hidden && !isCourseExpired(course.expiresAt, referenceDate);
}
