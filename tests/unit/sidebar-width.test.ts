import { describe, expect, it } from 'vitest';
import {
  SIDEBAR_MAX_WIDTH,
  SIDEBAR_MIN_WIDTH,
  SIDEBAR_WIDTH_STORAGE_KEY,
  clampSidebarWidth,
  loadSidebarWidth,
  maxSidebarWidth,
  parseSidebarWidth,
  saveSidebarWidth,
} from '../../src/components/navigation/sidebar-width';

describe('sidebar width helpers', () => {
  it('clamps widths between min and max bounds including narrow viewports', () => {
    expect(maxSidebarWidth()).toBe(SIDEBAR_MAX_WIDTH);
    expect(maxSidebarWidth(1440)).toBe(SIDEBAR_MAX_WIDTH);
    expect(maxSidebarWidth(961)).toBe(432);
    expect(maxSidebarWidth(400)).toBe(SIDEBAR_MIN_WIDTH);
    expect(clampSidebarWidth(100, 1440)).toBe(SIDEBAR_MIN_WIDTH);
    expect(clampSidebarWidth(640, 1440)).toBe(SIDEBAR_MAX_WIDTH);
    expect(clampSidebarWidth(460, 961)).toBe(432);
    expect(clampSidebarWidth(312.6, 1440)).toBe(313);
  });

  it('parses and sanitizes persisted width strings', () => {
    expect(parseSidebarWidth(null)).toBeNull();
    expect(parseSidebarWidth('')).toBeNull();
    expect(parseSidebarWidth('   ')).toBeNull();
    expect(parseSidebarWidth('wide')).toBeNull();
    expect(parseSidebarWidth('Infinity')).toBeNull();
    expect(parseSidebarWidth('120')).toBe(SIDEBAR_MIN_WIDTH);
    expect(parseSidebarWidth('999')).toBe(SIDEBAR_MAX_WIDTH);
    expect(parseSidebarWidth('345.4')).toBe(345);
  });

  it('saves, loads, clears, and tolerates blocked storage', () => {
    const map = new Map<string, string>();
    const storage = {
      getItem: (key: string) => map.get(key) ?? null,
      setItem: (key: string, value: string) => { map.set(key, value); },
      removeItem: (key: string) => { map.delete(key); },
    };

    expect(loadSidebarWidth(storage)).toBeNull();
    saveSidebarWidth(storage, 360);
    expect(map.get(SIDEBAR_WIDTH_STORAGE_KEY)).toBe('360');
    expect(loadSidebarWidth(storage)).toBe(360);

    saveSidebarWidth(storage, 999);
    expect(loadSidebarWidth(storage)).toBe(SIDEBAR_MAX_WIDTH);

    saveSidebarWidth(storage, null);
    expect(map.has(SIDEBAR_WIDTH_STORAGE_KEY)).toBe(false);
    expect(loadSidebarWidth(storage)).toBeNull();

    const blocked = {
      getItem: () => { throw new Error('denied'); },
      setItem: () => { throw new Error('denied'); },
      removeItem: () => { throw new Error('denied'); },
    };
    expect(loadSidebarWidth(blocked)).toBeNull();
    expect(() => saveSidebarWidth(blocked, 300)).not.toThrow();
  });
});
