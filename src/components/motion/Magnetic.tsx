"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MQ, motion } from "@/lib/motion";

/** Pulls its child up to 10 px toward the cursor. Fine pointers only. */
export function Magnetic({
  children,
  className = "inline-flex",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(`${MQ.motionOk} and ${MQ.finePointer}`, () => {
      const xTo = gsap.quickTo(el, "x", { duration: motion.durHover, ease: motion.easeOut });
      const yTo = gsap.quickTo(el, "y", { duration: motion.durHover, ease: motion.easeOut });
      const pull = gsap.utils.clamp(-motion.magnetic, motion.magnetic);

      const onMove = (e: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        const cx = rect.left - Number(gsap.getProperty(el, "x")) + rect.width / 2;
        const cy = rect.top - Number(gsap.getProperty(el, "y")) + rect.height / 2;
        xTo(pull(((e.clientX - cx) / (rect.width / 2)) * motion.magnetic));
        yTo(pull(((e.clientY - cy) / (rect.height / 2)) * motion.magnetic));
      };
      const onLeave = () => {
        xTo(0);
        yTo(0);
      };

      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
      return () => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
      };
    });
  });

  return (
    <span ref={ref} className={className}>
      {children}
    </span>
  );
}
