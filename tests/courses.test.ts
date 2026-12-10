import { describe, it, expect } from 'vitest';
import { isCourseExpired, isCourseVisible } from '../src/utils/courses';

describe('Course expiration utilities', () => {
  it('treats courses without expiresAt as non-expired', () => {
    expect(isCourseExpired(undefined, new Date('2030-01-01T00:00:00Z'))).toBe(
      false
    );
    expect(isCourseExpired('', new Date('2030-01-01T00:00:00Z'))).toBe(false);
  });

  it('treats malformed expiration dates safely as non-expired', () => {
    expect(
      isCourseExpired('not-a-date', new Date('2030-01-01T00:00:00Z'))
    ).toBe(false);
    expect(
      isCourseExpired('2027/12/09', new Date('2030-01-01T00:00:00Z'))
    ).toBe(false);
  });

  it('keeps a certification valid through the end of its expiration day (UTC)', () => {
    expect(
      isCourseExpired('2027-12-09', new Date('2027-12-09T23:59:59.999Z'))
    ).toBe(false);
  });

  it('marks a certification as expired immediately after its expiration day', () => {
    expect(
      isCourseExpired('2027-12-09', new Date('2027-12-10T00:00:00.000Z'))
    ).toBe(true);
    expect(
      isCourseExpired('2027-12-09', new Date('2028-01-01T00:00:00.000Z'))
    ).toBe(true);
  });

  it('evaluates isCourseVisible combining hidden flag and expiration date', () => {
    const now = new Date('2027-12-10T00:00:00.000Z');
    expect(isCourseVisible({ expiresAt: '2029-12-09' }, now)).toBe(true);
    expect(isCourseVisible({ expiresAt: '2027-12-09' }, now)).toBe(false);
    expect(
      isCourseVisible({ hidden: true, expiresAt: '2029-12-09' }, now)
    ).toBe(false);
    expect(isCourseVisible({}, now)).toBe(true);
  });
});
