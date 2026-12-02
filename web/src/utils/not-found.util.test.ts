import { describe, expect, it } from 'bun:test';
import { formatNotFoundPath, NOT_FOUND_QUICK_LINKS } from './not-found.util';

describe('not-found.util', () => {
  describe('NOT_FOUND_QUICK_LINKS', () => {
    it('provides 4 valid internal destinations starting with slash', () => {
      expect(NOT_FOUND_QUICK_LINKS).toHaveLength(4);
      for (const link of NOT_FOUND_QUICK_LINKS) {
        expect(link.href.startsWith('/')).toBe(true);
        expect(link.title.length).toBeGreaterThan(0);
        expect(link.description.length).toBeGreaterThan(0);
      }
    });
  });

  describe('formatNotFoundPath', () => {
    it('returns null for empty, invalid, protocol-relative, or internal 404 paths', () => {
      expect(formatNotFoundPath(undefined)).toBeNull();
      expect(formatNotFoundPath(null)).toBeNull();
      expect(formatNotFoundPath('')).toBeNull();
      expect(formatNotFoundPath('news/abc')).toBeNull();
      expect(formatNotFoundPath('//evil.example/test')).toBeNull();
      expect(formatNotFoundPath('/not-found')).toBeNull();
      expect(formatNotFoundPath('/_not-found')).toBeNull();
    });

    it('strips query/hash and preserves valid relative paths', () => {
      expect(formatNotFoundPath('/halaman-salah?ref=1#top')).toBe('/halaman-salah');
      expect(formatNotFoundPath('  /news/tidak-ada  ')).toBe('/news/tidak-ada');
    });

    it('truncates excessively long paths to keep UI tidy', () => {
      const longPath = `/${'a'.repeat(80)}`;
      const formatted = formatNotFoundPath(longPath);
      expect(formatted).not.toBeNull();
      expect(formatted?.length).toBe(64);
      expect(formatted?.endsWith('...')).toBe(true);
    });
  });
});
