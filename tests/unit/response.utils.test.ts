import { buildPaginationMeta, parsePaginationParams } from '../../src/utils/response';

describe('Pagination Utils', () => {
  describe('buildPaginationMeta', () => {
    it('calculates correct meta for page 1', () => {
      const meta = buildPaginationMeta(100, 1, 20);
      expect(meta.totalPages).toBe(5);
      expect(meta.hasNextPage).toBe(true);
      expect(meta.hasPrevPage).toBe(false);
    });

    it('calculates correct meta for last page', () => {
      const meta = buildPaginationMeta(100, 5, 20);
      expect(meta.hasNextPage).toBe(false);
      expect(meta.hasPrevPage).toBe(true);
    });

    it('handles zero total', () => {
      const meta = buildPaginationMeta(0, 1, 20);
      expect(meta.totalPages).toBe(0);
      expect(meta.hasNextPage).toBe(false);
    });
  });

  describe('parsePaginationParams', () => {
    it('parses valid page and limit', () => {
      const result = parsePaginationParams({ page: '2', limit: '10' });
      expect(result.page).toBe(2);
      expect(result.limit).toBe(10);
      expect(result.skip).toBe(10);
    });

    it('defaults to page=1, limit=20', () => {
      const result = parsePaginationParams({});
      expect(result.page).toBe(1);
      expect(result.limit).toBe(20);
    });

    it('caps limit at 100', () => {
      const result = parsePaginationParams({ limit: '999' });
      expect(result.limit).toBe(100);
    });

    it('floors page at 1 for negative input', () => {
      const result = parsePaginationParams({ page: '-5' });
      expect(result.page).toBe(1);
    });
  });
});
