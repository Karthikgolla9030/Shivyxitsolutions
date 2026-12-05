import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getLenisInstance } from '../../hooks/useSmoothScroll';

/**
 * Forces an immediate synchronous scroll reset to top (0, 0), temporarily
 * bypassing `html { scroll-behavior: smooth }` so mobile/touch browsers never
 * animate asynchronously or retain mid-page scroll offsets across route changes.
 */
function resetScrollToTopInstant() {
  const lenis = getLenisInstance();
  if (lenis) {
    lenis.scrollTo(0, { immediate: true });
  }

  const html = document.documentElement;
  const previousBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = 'auto';

  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  html.scrollTop = 0;
  document.body.scrollTop = 0;

  html.style.scrollBehavior = previousBehavior;
}

function scrollToHashTarget(hashId) {
  const target = document.getElementById(hashId);
  if (!target) return false;

  const lenis = getLenisInstance();
  if (lenis) {
    lenis.scrollTo(target, { offset: -84 });
  } else {
    target.scrollIntoView({ behavior: 'smooth' });
  }
  return true;
}

/**
 * Centralized React Router scroll restoration component.
 * Runs synchronously in useLayoutEffect before paint and before page GSAP
 * ScrollTrigger setup so destination pages always appear at the top (0) on
 * mobile, tablet, and desktop while preserving anchor links and POP history.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const previousPathnameRef = useRef(pathname);

  useLayoutEffect(() => {
    const pathnameChanged = previousPathnameRef.current !== pathname;
    previousPathnameRef.current = pathname;

    // Preserve browser Back/Forward scroll restoration on POP navigations
    if (navigationType === 'POP') {
      return undefined;
    }

    // Cross-page navigation with no section hash: snap immediately to top before paint
    if (pathnameChanged && !hash) {
      resetScrollToTopInstant();
      return undefined;
    }

    // Cross-page navigation targeting a section hash (e.g., /services#engagement):
    // start from top synchronously, then scroll smoothly to target after paint
    if (pathnameChanged && hash) {
      resetScrollToTopInstant();
    }

    return undefined;
  }, [pathname, hash, navigationType]);

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const rafId = requestAnimationFrame(() => {
        if (!scrollToHashTarget(targetId)) {
          resetScrollToTopInstant();
        }
        ScrollTrigger.refresh();
      });
      return () => cancelAnimationFrame(rafId);
    }

    if (navigationType !== 'POP') {
      // Defensive post-layout check in case mobile browser momentum nudged scrollY
      if (window.scrollY !== 0) {
        resetScrollToTopInstant();
      }
      const rafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
      return () => cancelAnimationFrame(rafId);
    }

    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(rafId);
  }, [pathname, hash, navigationType]);

  return null;
}
