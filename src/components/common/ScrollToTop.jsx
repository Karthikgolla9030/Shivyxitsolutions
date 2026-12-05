import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getLenisInstance } from '../../hooks/useSmoothScroll';

const STORAGE_KEY = 'shivyx_scroll_positions';
const MAX_STORED_ENTRIES = 50;

/**
 * Reads persisted numeric scroll offsets from sessionStorage safely.
 * Stores only history entry keys mapped to non-sensitive integer scroll offsets.
 */
function readStoredPositions() {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed;
  } catch {
    return {};
  }
}

function writeStoredPositions(map) {
  try {
    const entries = Object.entries(map);
    const trimmed =
      entries.length > MAX_STORED_ENTRIES
        ? Object.fromEntries(entries.slice(entries.length - MAX_STORED_ENTRIES))
        : map;
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  } catch {
    // Ignore storage quota or private-mode restriction errors cleanly
  }
}

/**
 * Forces an immediate synchronous scroll to `targetY`, temporarily bypassing
 * `html { scroll-behavior: smooth }` and syncing Lenis on desktop so mobile
 * and desktop never lag, animate asynchronously, or preserve stale offsets.
 */
function scrollToPositionInstant(targetY) {
  const safeY = Math.max(0, Math.round(Number(targetY) || 0));
  const lenis = getLenisInstance();
  if (lenis) {
    lenis.scrollTo(safeY, { immediate: true });
  }

  const html = document.documentElement;
  const previousBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = 'auto';

  window.scrollTo({ top: safeY, left: 0, behavior: 'instant' });
  html.scrollTop = safeY;
  document.body.scrollTop = safeY;

  html.style.scrollBehavior = previousBehavior;
}

function scrollToHashTarget(hashId, smooth = true) {
  const target = document.getElementById(hashId);
  if (!target) return false;

  const top = Math.max(
    0,
    Math.round(target.getBoundingClientRect().top + window.scrollY - 84)
  );
  const lenis = getLenisInstance();
  if (lenis) {
    lenis.scrollTo(target, { offset: -84, immediate: !smooth });
  } else if (smooth) {
    window.scrollTo({ top, left: 0, behavior: 'smooth' });
  } else {
    scrollToPositionInstant(top);
  }
  return true;
}

/**
 * Centralized history-aware scroll restoration component using React Router's
 * location.key + useNavigationType() + sessionStorage:
 * - PUSH navigation: starts destination page at top (0).
 * - REPLACE navigation: resets to top on pathname change; keeps position on same-page query updates.
 * - POP navigation (Browser Back / Forward / Refresh): restores saved entry offset after render.
 * - Hash anchors: preserves section scrolling while keeping history coordinates updated.
 */
export function ScrollToTop() {
  const { key: rawKey, pathname, search, hash } = useLocation();
  const navigationType = useNavigationType();
  const entryKey = `${rawKey || 'default'}:${pathname}${search}`;

  const positionsRef = useRef(null);
  if (positionsRef.current === null && typeof window !== 'undefined') {
    positionsRef.current = readStoredPositions();
  }

  const activeKeyRef = useRef(entryKey);
  const previousPathnameRef = useRef(pathname);
  const isRestoringRef = useRef(false);

  // Tell browsers not to auto-guess SPA scroll offsets over our history-keyed map
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      const prev = window.history.scrollRestoration;
      window.history.scrollRestoration = 'manual';
      return () => {
        window.history.scrollRestoration = prev;
      };
    }
    return undefined;
  }, []);

  // Track ongoing scroll position synchronously in memory for active key,
  // and debounce persistence to sessionStorage for zero-jank scrolling.
  useEffect(() => {
    let persistTimer = null;

    const flushToStorage = () => {
      persistTimer = null;
      writeStoredPositions(positionsRef.current);
    };

    const handleScroll = () => {
      if (isRestoringRef.current) return;
      const activeKey = activeKeyRef.current;
      if (!activeKey) return;

      positionsRef.current[activeKey] = Math.round(
        window.scrollY || document.documentElement.scrollTop || 0
      );

      if (persistTimer !== null) clearTimeout(persistTimer);
      persistTimer = setTimeout(flushToStorage, 80);
    };

    const handlePageHide = () => {
      if (isRestoringRef.current) return;
      const activeKey = activeKeyRef.current;
      if (!activeKey) return;
      positionsRef.current[activeKey] = Math.round(
        window.scrollY || document.documentElement.scrollTop || 0
      );
      if (persistTimer !== null) {
        clearTimeout(persistTimer);
        persistTimer = null;
      }
      writeStoredPositions(positionsRef.current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('beforeunload', handlePageHide);

    return () => {
      if (persistTimer !== null) clearTimeout(persistTimer);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pagehide', handlePageHide);
      window.removeEventListener('beforeunload', handlePageHide);
    };
  }, []);

  // Apply scroll reset or restoration synchronously BEFORE paint & GSAP init
  useLayoutEffect(() => {
    const previousKey = activeKeyRef.current;
    const previousPathname = previousPathnameRef.current;
    const pathnameChanged = previousPathname !== pathname;
    const map = positionsRef.current || {};

    // Persist map on key change without reading post-unmount browser-clamped scrollY,
    // since handleScroll already recorded the outgoing page's true offset synchronously.
    if (previousKey && previousKey !== entryKey) {
      if (typeof map[previousKey] !== 'number') {
        map[previousKey] = 0;
      }
      writeStoredPositions(map);
    }

    activeKeyRef.current = entryKey;
    previousPathnameRef.current = pathname;

    if (navigationType === 'POP') {
      const savedY = map[entryKey];
      if (typeof savedY === 'number' && Number.isFinite(savedY) && (!hash || savedY > 0)) {
        isRestoringRef.current = true;
        scrollToPositionInstant(savedY);
      } else if (hash) {
        // Direct URL load or unseen entry with hash: handled in useEffect
        isRestoringRef.current = true;
      } else {
        scrollToPositionInstant(0);
        map[entryKey] = 0;
        writeStoredPositions(map);
      }
      return undefined;
    }

    if (navigationType === 'REPLACE') {
      if (pathnameChanged && !hash) {
        scrollToPositionInstant(0);
        map[entryKey] = 0;
        writeStoredPositions(map);
      }
      return undefined;
    }

    // PUSH navigation
    if (!hash) {
      if (pathnameChanged || previousKey !== entryKey) {
        scrollToPositionInstant(0);
        map[entryKey] = 0;
        writeStoredPositions(map);
      }
    } else if (pathnameChanged) {
      scrollToPositionInstant(0);
    }

    return undefined;
  }, [entryKey, pathname, hash, navigationType]);

  // Verify post-layout scroll height & refresh GSAP ScrollTrigger after DOM renders
  useEffect(() => {
    const map = positionsRef.current || {};

    if (navigationType === 'POP') {
      const savedY = map[entryKey];
      if (typeof savedY === 'number' && Number.isFinite(savedY) && (!hash || savedY > 0)) {
        const raf1 = requestAnimationFrame(() => {
          const maxScroll = Math.max(
            0,
            document.documentElement.scrollHeight - window.innerHeight
          );
          const clampedY = Math.min(savedY, maxScroll);
          scrollToPositionInstant(clampedY);
          ScrollTrigger.refresh();
          requestAnimationFrame(() => {
            isRestoringRef.current = false;
          });
        });
        return () => {
          cancelAnimationFrame(raf1);
          isRestoringRef.current = false;
        };
      }
    }

    if (hash) {
      const targetId = hash.slice(1);
      const isInitialLoad = navigationType === 'POP';
      const rafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        if (!scrollToHashTarget(targetId, !isInitialLoad)) {
          scrollToPositionInstant(0);
        }
        isRestoringRef.current = false;
      });
      return () => {
        cancelAnimationFrame(rafId);
        isRestoringRef.current = false;
      };
    }

    const rafId = requestAnimationFrame(() => {
      if (navigationType === 'PUSH' && window.scrollY !== 0) {
        scrollToPositionInstant(0);
        map[entryKey] = 0;
        writeStoredPositions(map);
      }
      isRestoringRef.current = false;
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(rafId);
      isRestoringRef.current = false;
    };
  }, [entryKey, pathname, hash, navigationType]);

  return null;
}
