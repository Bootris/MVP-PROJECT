/**
 * Motion tokens from the design system (System.dc.html, section 07).
 * The same values exist as CSS custom properties in globals.css.
 */
export const motion = {
  durMicro: 0.12,
  durFade: 0.2,
  durHover: 0.38,
  durReveal: 1,
  durPage: 0.9,
  stagger: 0.08,
  typeChar: 0.018,
  countUp: 1.4,
  easeOut: "expo.out", // cubic-bezier(.16, 1, .3, 1)
  lenisLerp: 0.09,
  tiltCursor: 8, // degrees, hero device follows the cursor
  tiltScroll: 18, // degrees, pinned laptop rotation
  magnetic: 10, // px
} as const;

/** Media queries shared by CSS (`pin:` variant in globals.css) and GSAP. */
export const MQ = {
  motionOk: "(prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
  /** Pinned, scroll-driven sections: desktop only, never with reduced motion. */
  pin: "(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)",
  finePointer: "(hover: hover) and (pointer: fine)",
} as const;
