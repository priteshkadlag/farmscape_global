"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { ArrowUpRight, ChevronDown, Phone } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { contact, mainNav, type NavItem } from "@/content/site";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Logo } from "./Logo";

const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));
const ease = [0.22, 1, 0.36, 1] as const;

/** Link text that rolls up on hover: the label slides out and an identical copy rises in. */
function RollText({ children }: { children: string }) {
  return (
    <span className="relative inline-flex overflow-hidden">
      <span className="transition-transform duration-500 ease-[var(--ease-precise)] group-hover/nav:-translate-y-full">{children}</span>
      <span className="absolute inset-0 translate-y-full transition-transform duration-500 ease-[var(--ease-precise)] group-hover/nav:translate-y-0" aria-hidden="true">
        {children}
      </span>
    </span>
  );
}

/**
 * Site header.
 * - Transparent over dark heroes; once scrolled it becomes a floating, inset bar.
 * - Hides while scrolling down and slides back on any scroll up.
 * - Desktop links roll on hover and share one sliding highlight.
 * - Mobile menu opens as a full-screen slate panel that expands from the button.
 */
export function Header() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    // Stay transparent while a full-bleed dark scene is behind the header.
    const onScroll = () => {
      const underOverlay = Array.from(document.querySelectorAll("[data-header-overlay]")).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= 80 && r.bottom > 80;
      });
      setScrolled(window.scrollY > 24 && !underOverlay);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Hide on the way down, return on the way up (never near the top or with a menu open).
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    const delta = y - prev;
    if (y < 160) setHidden(false);
    else if (delta > 6) setHidden(true);
    else if (delta < -6) setHidden(false);
  });

  // Close menus on navigation.
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMobileOpen(false);
  }

  const solid = scrolled || mobileOpen;
  const show = !hidden || mobileOpen || dropdownOpen || reduce;

  return (
    <>
      <m.header
        className="fixed inset-x-0 top-0 z-50"
        initial={false}
        animate={{ y: show ? 0 : "-115%" }}
        transition={{ duration: 0.5, ease }}
      >
        <div className={cn("transition-[padding] duration-500 ease-[var(--ease-precise)]", scrolled && !mobileOpen ? "px-3 pt-3 sm:px-5" : "px-0 pt-0")}>
          <div
            className={cn(
              "mx-auto transition-[max-width,background-color,box-shadow,color,border-color] duration-500 ease-[var(--ease-precise)]",
              mobileOpen
                ? "max-w-full border-b border-transparent bg-ink text-paper"
                : scrolled
                  ? "max-w-[86rem] border border-ink/10 bg-paper/85 text-ink shadow-[0_18px_50px_-24px_rgb(46_59_71/0.45)] backdrop-blur-xl"
                  : "on-dark max-w-full border-b border-paper/10 bg-transparent text-paper",
            )}
          >
            <div className={cn("flex items-center justify-between gap-6 transition-[height,padding] duration-500", scrolled && !mobileOpen ? "h-16 px-4 sm:px-6" : "container-site h-[var(--header-h)]")}>
              <Logo light={!solid || mobileOpen} priority />

              <nav aria-label="Main" className="hidden xl:block" onMouseLeave={() => setHovered(null)}>
                <ul className="flex items-center">
                  {mainNav.map((item) =>
                    item.children ? (
                      <DesktopDropdown
                        key={item.href}
                        item={item}
                        pathname={pathname}
                        solid={solid}
                        hovered={hovered === item.href}
                        onHover={() => setHovered(item.href)}
                        onOpenChange={setDropdownOpen}
                      />
                    ) : (
                      <li key={item.href} className="relative" onMouseEnter={() => setHovered(item.href)}>
                        {hovered === item.href && <NavHighlight solid={solid} />}
                        <Link
                          href={item.href}
                          aria-current={isActive(pathname, item.href) ? "page" : undefined}
                          className="group/nav relative inline-flex min-h-11 items-center gap-2 px-3.5 text-sm font-medium"
                        >
                          {isActive(pathname, item.href) && <span className="size-1.5 bg-lime" aria-hidden="true" />}
                          <RollText>{item.label}</RollText>
                        </Link>
                      </li>
                    ),
                  )}
                </ul>
              </nav>

              <div className="flex items-center gap-2">
                <a
                  href={contact.phoneHref}
                  className={cn(
                    "hidden size-11 items-center justify-center border transition-colors lg:inline-flex",
                    solid ? "border-ink/15 hover:border-ink hover:bg-ink hover:text-lime" : "border-paper/25 hover:border-paper hover:bg-paper hover:text-ink",
                  )}
                >
                  <Phone className="size-4" aria-hidden="true" />
                  <span className="sr-only">Call {contact.phoneDisplay}</span>
                </a>
                <div className="hidden md:block">
                  <ButtonLink href="/request-a-quote" variant={solid && !mobileOpen ? "primary" : "accent"} magnetic className="min-h-11 whitespace-nowrap px-5 text-sm">
                    Request a Quote
                  </ButtonLink>
                </div>
                <MenuButton open={mobileOpen} onToggle={() => setMobileOpen((o) => !o)} />
              </div>
            </div>
          </div>
        </div>
      </m.header>
      {/* Outside <header>: its transform and backdrop-filter would otherwise trap position:fixed */}
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} pathname={pathname} />
    </>
  );
}

/** One highlight shared by every link; Motion slides it to whichever is hovered. */
function NavHighlight({ solid }: { solid: boolean }) {
  return (
    <m.span
      layoutId="nav-highlight"
      className={cn("absolute inset-y-1 inset-x-0", solid ? "bg-ink/[0.06]" : "bg-paper/12")}
      transition={{ type: "spring", stiffness: 420, damping: 36 }}
      aria-hidden="true"
    />
  );
}

/** Two bars that become a cross. */
function MenuButton({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      className="relative inline-flex size-11 items-center justify-center xl:hidden"
      aria-expanded={open}
      aria-controls="mobile-menu"
      onClick={onToggle}
    >
      <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      <span className="relative block h-3 w-6" aria-hidden="true">
        <m.span className="absolute left-0 top-0 h-0.5 w-6 bg-current" animate={open ? { top: 5, rotate: 45 } : { top: 0, rotate: 0 }} transition={{ duration: 0.4, ease }} />
        <m.span
          className="absolute bottom-0 right-0 h-0.5 bg-current"
          animate={open ? { bottom: 5, rotate: -45, width: 24 } : { bottom: 0, rotate: 0, width: 16 }}
          transition={{ duration: 0.4, ease }}
        />
      </span>
    </button>
  );
}

function DesktopDropdown({
  item,
  pathname,
  solid,
  hovered,
  onHover,
  onOpenChange,
}: {
  item: NavItem;
  pathname: string;
  solid: boolean;
  hovered: boolean;
  onHover: () => void;
  onOpenChange: (open: boolean) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  // A mouse click arrives right after hover opened the menu; don’t let it close it.
  const openedByHover = useRef(false);
  const menuId = useId();
  const reduce = useReducedMotion();
  // Keeps the header from hiding while the panel is open.
  useEffect(() => onOpenChange(open), [open, onOpenChange]);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        ref.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const active = isActive(pathname, item.href);
  const children = item.children ?? [];

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={() => {
        onHover();
        openedByHover.current = !open;
        setOpen(true);
      }}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      {hovered && <NavHighlight solid={solid} />}
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => {
          if (openedByHover.current) {
            openedByHover.current = false;
            return;
          }
          setOpen((o) => !o);
        }}
        className="group/nav relative inline-flex min-h-11 items-center gap-1.5 px-3.5 text-sm font-medium"
      >
        {active && <span className="size-1.5 bg-lime" aria-hidden="true" />}
        <RollText>{item.label}</RollText>
        <ChevronDown className={cn("size-4 transition-transform duration-300", open && "rotate-180")} aria-hidden="true" />
      </button>
      <AnimatePresence>
        {open && (
          <m.div
            id={menuId}
            initial={reduce ? false : { opacity: 0, y: 10, clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0, y: 6, clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.4, ease }}
            className="absolute left-1/2 top-full w-[34rem] -translate-x-1/2 pt-3"
          >
            <div className="grid grid-cols-[1fr_13rem] border border-ink/10 bg-paper text-ink shadow-[0_30px_60px_-30px_rgb(46_59_71/0.5)]">
              <ul className="p-3">
                {children.map((c, i) => (
                  <m.li key={c.href} initial={reduce ? false : { opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + i * 0.05, duration: 0.35, ease }}>
                    <Link
                      href={c.href}
                      aria-current={pathname === c.href ? "page" : undefined}
                      className="group/item flex min-h-14 items-center justify-between gap-4 px-3 transition-colors hover:bg-concrete-100 aria-[current=page]:text-brand"
                      onClick={() => setOpen(false)}
                    >
                      <span>
                        <span className="block font-display text-lg font-semibold tracking-tight">{c.label}</span>
                      </span>
                      <ArrowUpRight className="size-4 -translate-x-1 opacity-0 transition duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100" aria-hidden="true" />
                    </Link>
                  </m.li>
                ))}
              </ul>
              <Link href="/projects" className="group/feat relative block overflow-hidden" onClick={() => setOpen(false)}>
                <Image src="/media/projects/latambarcem-breweries-bicholim-1.jpg" alt="" fill sizes="208px" className="object-cover transition-transform duration-700 group-hover/feat:scale-110" />
                <span className="absolute inset-0 bg-linear-to-t from-ink/90 to-ink/10" aria-hidden="true" />
                <span className="absolute inset-x-4 bottom-4 text-paper">
                  <span className="block font-mono text-[0.6rem] uppercase tracking-[0.2em] text-lime">Portfolio</span>
                  <span className="mt-1 block font-display text-lg font-semibold leading-tight">Structures across India</span>
                </span>
              </Link>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </li>
  );
}

function MobileMenu({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panel) {
        // Keep focus inside the open menu.
        const els = Array.from(panel.querySelectorAll<HTMLElement>("a,button"));
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  // Expands as a circle from the menu button (top-right).
  const closed = "circle(0% at calc(100% - 2.5rem) 2.25rem)";
  const opened = "circle(150% at calc(100% - 2.5rem) 2.25rem)";

  return (
    <AnimatePresence>
      {open && (
        <m.div
          id="mobile-menu"
          ref={panelRef}
          data-lenis-prevent
          initial={reduce ? false : { clipPath: closed }}
          animate={{ clipPath: opened }}
          exit={reduce ? { opacity: 0 } : { clipPath: closed }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          className="on-dark fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 overflow-y-auto bg-ink text-paper xl:hidden"
        >
          <div className="bg-blueprint-dark pointer-events-none absolute inset-0" aria-hidden="true" />
          <nav aria-label="Mobile" className="container-site relative flex min-h-full flex-col py-8">
            <ul>
              {mainNav.map((item, i) => (
                <li key={item.href} className="overflow-hidden border-b border-paper/10">
                  <m.div
                    initial={reduce ? false : { y: "110%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "110%" }}
                    transition={{ delay: 0.25 + 0.05 * i, duration: 0.6, ease }}
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive(pathname, item.href) ? "page" : undefined}
                      className="flex min-h-16 items-center justify-between gap-4 font-display text-[clamp(1.8rem,7vw,2.6rem)] font-semibold tracking-tight aria-[current=page]:text-lime"
                      onClick={onClose}
                    >
                      {item.label}
                      <span className="font-mono text-xs text-steel-400">{String(i + 1).padStart(2, "0")}</span>
                    </Link>
                    {item.children && (
                      <ul className="flex flex-wrap gap-x-6 pb-4">
                        {item.children
                          .filter((c) => c.href !== item.href)
                          .map((c) => (
                            <li key={c.href}>
                              <Link
                                href={c.href}
                                aria-current={pathname === c.href ? "page" : undefined}
                                className="flex min-h-11 items-center text-steel-300 aria-[current=page]:text-lime"
                                onClick={onClose}
                              >
                                {c.label}
                              </Link>
                            </li>
                          ))}
                      </ul>
                    )}
                  </m.div>
                </li>
              ))}
            </ul>
            <m.div
              className="mt-auto grid gap-3 pt-10"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5, ease }}
            >
              <ButtonLink href="/request-a-quote" variant="accent" onClick={onClose}>
                Request a Quote
              </ButtonLink>
              <div className="grid grid-cols-2 gap-3">
                <ButtonLink href={contact.phoneHref} variant="outline-light" icon={<Phone className="size-4" />}>
                  Call
                </ButtonLink>
                <ButtonLink href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" variant="outline-light" icon={<WhatsAppIcon className="size-4" />}>
                  WhatsApp
                </ButtonLink>
              </div>
              <p className="mt-4 text-sm text-steel-400">{contact.email}</p>
            </m.div>
          </nav>
        </m.div>
      )}
    </AnimatePresence>
  );
}
