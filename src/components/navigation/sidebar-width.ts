export const SIDEBAR_DEFAULT_WIDTH = 272;
export const SIDEBAR_MIN_WIDTH = 220;
export const SIDEBAR_MAX_WIDTH = 480;
export const SIDEBAR_MAX_VIEWPORT_RATIO = 0.45;
export const SIDEBAR_KEYBOARD_STEP = 16;
export const SIDEBAR_KEYBOARD_LARGE_STEP = 32;
export const SIDEBAR_WIDTH_STORAGE_KEY = 'aidevcourse:sidebar-width';

type WidthStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

export function maxSidebarWidth(viewportWidth?: number) {
  if (typeof viewportWidth === 'number' && Number.isFinite(viewportWidth) && viewportWidth > 0) {
    return Math.max(SIDEBAR_MIN_WIDTH, Math.min(SIDEBAR_MAX_WIDTH, Math.floor(viewportWidth * SIDEBAR_MAX_VIEWPORT_RATIO)));
  }
  return SIDEBAR_MAX_WIDTH;
}

export function clampSidebarWidth(width: number, viewportWidth?: number) {
  return Math.round(Math.min(maxSidebarWidth(viewportWidth), Math.max(SIDEBAR_MIN_WIDTH, width)));
}

export function parseSidebarWidth(raw: string | null) {
  if (raw === null) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed)) return null;
  return clampSidebarWidth(parsed);
}

export function loadSidebarWidth(storage?: Pick<Storage, 'getItem'> | null, key = SIDEBAR_WIDTH_STORAGE_KEY) {
  if (!storage) return null;
  try {
    return parseSidebarWidth(storage.getItem(key));
  } catch {
    return null;
  }
}

export function saveSidebarWidth(storage: Pick<Storage, 'setItem' | 'removeItem'> | null | undefined, width: number | null, key = SIDEBAR_WIDTH_STORAGE_KEY) {
  if (!storage) return;
  try {
    if (width === null) storage.removeItem(key);
    else storage.setItem(key, String(clampSidebarWidth(width)));
  } catch { /* Keep this visit usable without storage. */ }
}

function browserStorage(): WidthStorage | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage;
  } catch {
    return null;
  }
}

function createSidebarWidthStore(key: string) {
  let cachedWidth: number | null | undefined;
  const listeners = new Set<() => void>();

  function read() {
    if (cachedWidth === undefined) cachedWidth = loadSidebarWidth(browserStorage(), key);
    return cachedWidth;
  }

  function update(next: number | null) {
    if (cachedWidth === next) return;
    cachedWidth = next;
    listeners.forEach(listener => listener());
  }

  function write(width: number | null, options?: { persist?: boolean; viewportWidth?: number }) {
    const next = width === null ? null : clampSidebarWidth(width, options?.viewportWidth);
    if (options?.persist !== false) saveSidebarWidth(browserStorage(), next, key);
    update(next);
  }

  function subscribe(listener: () => void) {
    listeners.add(listener);
    const handleStorage = (event: StorageEvent) => {
      if (event.key === null || event.key === key) update(loadSidebarWidth(browserStorage(), key));
    };
    window.addEventListener('storage', handleStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener('storage', handleStorage);
    };
  }

  return { read, write, subscribe };
}

export const sidebarWidth = createSidebarWidthStore(SIDEBAR_WIDTH_STORAGE_KEY);
export const blogSidebarWidth = createSidebarWidthStore('aidevcourse:blog-sidebar-width');
