import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import logoOnLight from "../../../public/media/brand/formscape-global-logo-on-light.png";
import logoOnDark from "../../../public/media/brand/formscape-global-logo-on-dark.png";

/**
 * The Formscape Global mark (Nov 2026 identity): a slate "F" in isometric
 * projection with an Electric Lime member floating on its hidden connection.
 * Geometry traced from the supplied logo artwork. `light` is for dark surfaces.
 */
export const MARK_PATHS = {
  frame: "M0 117L233 0V82L82 158V285L0 326Z",
  lime: "M101 172L254 94V184L101 261Z",
} as const;

export function LogoMark({ light, className }: { light?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 254 326" className={className} aria-hidden="true" focusable="false">
      <path d={MARK_PATHS.frame} fill={light ? "var(--color-paper)" : "var(--color-ink)"} />
      <path d={MARK_PATHS.lime} fill="var(--color-lime)" />
    </svg>
  );
}

/** Formscape Global logo lockup. `light` is the variant for dark backgrounds. */
export function Logo({ light, className, priority }: { light?: boolean; className?: string; priority?: boolean }) {
  return (
    <Link href="/" className={cn("inline-flex shrink-0 items-center", className)} aria-label="Formscape Global — home">
      <Image
        src={light ? logoOnDark : logoOnLight}
        alt=""
        preload={priority}
        sizes="(min-width: 640px) 220px, 184px"
        className="h-10 w-auto sm:h-12"
      />
    </Link>
  );
}
