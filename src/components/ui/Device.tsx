import Image from "next/image";
import type { ReactNode } from "react";

/**
 * CSS device mockups (design/Devices.dc.html): an ink laptop lid with a
 * light deck, and an ink phone. Screens show a real screenshot when a
 * `src` is set and a labelled tinted slot until then.
 */

export function Screen({
  src,
  label,
  alt,
  sizes = "(min-width: 1024px) 720px, 100vw",
  priority,
  className = "",
}: {
  src: string | null;
  label: ReactNode;
  alt?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`slot relative h-full w-full ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={alt ?? ""}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top"
        />
      ) : (
        <span className="px-3">{label}</span>
      )}
    </div>
  );
}

const lid = {
  hero: "rounded-[12px_12px_4px_4px] p-[8px_8px_14px] shadow-[0_30px_60px_-30px_rgb(11_11_15/0.45)] lg:rounded-[16px_16px_6px_6px] lg:p-[12px_12px_20px] lg:shadow-[0_50px_90px_-40px_rgb(11_11_15/0.45)]",
  work: "rounded-[10px_10px_3px_3px] p-[6px_6px_10px] lg:rounded-[18px_18px_6px_6px] lg:p-[14px_14px_22px] lg:shadow-[0_60px_100px_-50px_rgb(11_11_15/0.5)]",
  case: "rounded-[12px_12px_4px_4px] p-[8px_8px_14px] shadow-[0_30px_60px_-30px_rgb(11_11_15/0.45)] lg:rounded-[18px_18px_6px_6px] lg:p-[16px_16px_26px] lg:shadow-[0_70px_120px_-60px_rgb(11_11_15/0.55)]",
} as const;

const deck = {
  hero: "mx-[-6%] h-[10px] rounded-b-[10px] lg:h-[14px] lg:rounded-b-[14px]",
  work: "mx-[-6%] hidden h-4 rounded-b-2xl lg:block",
  case: "mx-[-6%] h-[10px] rounded-b-[10px] lg:mx-[-3%] lg:h-[18px] lg:rounded-b-[18px]",
} as const;

export function Laptop({
  variant = "hero",
  ratio = "16 / 10",
  children,
  className = "",
}: {
  variant?: keyof typeof lid;
  /** Screen aspect ratio. */
  ratio?: string;
  /** One or more <Screen>s; several are stacked for cross-fades. */
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className={`bg-ink ${lid[variant]}`}>
        <div
          className="relative grid overflow-hidden rounded-[2px] lg:rounded-[4px] [&>*]:[grid-area:1/1]"
          style={{ aspectRatio: ratio }}
        >
          {children}
        </div>
      </div>
      <div
        aria-hidden="true"
        className={`border-t border-device-edge bg-device-base ${deck[variant]}`}
      />
    </div>
  );
}

export function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-[18px] bg-ink p-[5px] shadow-[0_30px_60px_-24px_rgb(11_11_15/0.5)] lg:rounded-[26px] lg:p-[7px] ${className}`}
    >
      <div className="aspect-[9/19.5] overflow-hidden rounded-[14px] lg:rounded-[20px]">{children}</div>
    </div>
  );
}
