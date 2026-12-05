import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Coordinates GSAP + ScrollTrigger entrance and scroll-reveal animations
 * scoped to the current route container, with responsive motion profiles
 * for desktop, tablet, and mobile and full reduced-motion support.
 */
export function usePageAnimations(containerRef, triggerKey) {
  useLayoutEffect(() => {
    const root = containerRef?.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();

    const setupMotion = ({ yOffset, staggerStep, duration, allowScale }) => {
      // 1. Hero Entrance Timeline (above-the-fold, runs immediately on mount)
      const hero = root.querySelector('[data-animate="hero"]');
      if (hero) {
        const eyebrow = hero.querySelector('[data-hero-eyebrow]');
        const title = hero.querySelector('[data-hero-title]');
        const desc = hero.querySelector('[data-hero-desc]');
        const actions = hero.querySelector('[data-hero-actions]');
        const media = hero.querySelector('[data-hero-media]');

        const tl = gsap.timeline({
          defaults: { ease: 'power3.out', clearProps: 'transform,opacity' },
        });

        if (eyebrow) {
          tl.from(eyebrow, { y: yOffset * 0.45, opacity: 0, duration: duration * 0.65 }, 0);
        }
        if (title) {
          tl.from(title, { y: yOffset, opacity: 0, duration }, 0.06);
        }
        if (desc) {
          tl.from(desc, { y: yOffset * 0.75, opacity: 0, duration: duration * 0.85 }, 0.14);
        }
        if (actions) {
          tl.from(actions, { y: yOffset * 0.6, opacity: 0, duration: duration * 0.8 }, 0.22);
        }
        if (media) {
          tl.from(
            media,
            {
              y: yOffset * 0.7,
              scale: allowScale ? 0.985 : 1,
              opacity: 0,
              duration: duration * 0.95,
            },
            0.12
          );
        }
      }

      // 2. Single-element Scroll Reveals (section headers, descriptions, CTA banners)
      root.querySelectorAll('[data-animate="reveal"], [data-animate="cta"]').forEach((el) => {
        gsap.from(el, {
          y: yOffset,
          opacity: 0,
          duration,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        });
      });

      // 3. Media / Image Reveals
      root.querySelectorAll('[data-animate="media"]').forEach((el) => {
        gsap.from(el, {
          y: yOffset,
          scale: allowScale ? 0.985 : 1,
          opacity: 0,
          duration: duration * 1.05,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // 4. Staggered Card & List Groups
      root.querySelectorAll('[data-animate="stagger-group"]').forEach((group) => {
        const items = group.querySelectorAll('[data-animate="stagger-item"]');
        if (!items.length) return;

        gsap.from(items, {
          y: yOffset,
          opacity: 0,
          duration: duration * 0.9,
          stagger: staggerStep,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // 5. Process Timeline Steps
      root.querySelectorAll('[data-animate="timeline-group"]').forEach((group) => {
        const steps = group.querySelectorAll('[data-animate="timeline-step"]');
        if (!steps.length) return;

        gsap.from(steps, {
          y: yOffset * 0.85,
          opacity: 0,
          duration: duration * 0.85,
          stagger: staggerStep * 1.1,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // 6. Subtle Metric Count-Up
      root.querySelectorAll('[data-animate="metric-value"]').forEach((el) => {
        const finalText = el.getAttribute('data-metric-target') || el.textContent?.trim() || '';
        const match = finalText.match(/^(\d+(?:\.\d+)?)(.*)$/);
        if (!match) return;

        const targetNum = Number(match[1]);
        const decimalPlaces = (match[1].split('.')[1] || '').length;
        const suffix = match[2] || '';
        const counter = { val: targetNum * 0.6 };

        gsap.to(counter, {
          val: targetNum,
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${counter.val.toFixed(decimalPlaces)}${suffix}`;
          },
          onComplete: () => {
            el.textContent = finalText;
          },
        });
      });
    };

    mm.add(
      {
        isDesktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        isTablet: '(min-width: 768px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)',
        isMobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const { isDesktop, isTablet } = context.conditions;

        if (isDesktop) {
          setupMotion({ yOffset: 14, staggerStep: 0.055, duration: 0.48, allowScale: true });
        } else if (isTablet) {
          setupMotion({ yOffset: 11, staggerStep: 0.045, duration: 0.42, allowScale: false });
        } else {
          setupMotion({ yOffset: 8, staggerStep: 0.03, duration: 0.34, allowScale: false });
        }
      }
    );

    return () => {
      mm.revert();
    };
  }, [containerRef, triggerKey]);
}
