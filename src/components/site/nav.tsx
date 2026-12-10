"use client";

import { useState, type ComponentProps } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { nav, site } from "@/lib/content";
import { EASE_OUT } from "@/lib/motion";
import { ArrowUpRight } from "@/components/icons";
import { NAV_BACK } from "@/components/page-transition";

export function NavPill() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  // The admin area has its own header.
  if (pathname.startsWith("/admin")) return null;
  // On subpages, prefix section anchors with "/" so they navigate home first,
  // client-side, sliding back the way the visitor came.
  const to = (hash: string) => (isHome ? hash : `/${hash}`);
  const NavLink = isHome ? HashLink : HomeLink;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4"
      style={{ viewTransitionName: "site-nav" }}
    >
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.1 }}
        className="pointer-events-auto w-full max-w-[360px]"
      >
        <div className="rounded-2xl border border-white/10 bg-card/80 p-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl">
          <div className="flex items-center justify-between gap-2">
            <NavLink
              href={isHome ? "#top" : "/"}
              onClick={() => setOpen(false)}
              className="pl-3 text-[15px] font-semibold tracking-tight"
            >
              {site.firstName}
              <span className="text-muted-foreground">.</span>
            </NavLink>
            <div className="flex items-center gap-1.5">
              {/* The one primary action, on every page, never behind the menu. */}
              <NavLink
                href={to("#contact")}
                onClick={() => setOpen(false)}
                className="flex h-10 items-center gap-1.5 rounded-xl bg-foreground px-4 text-[15px] font-medium text-background transition-transform duration-150 ease-out active:scale-[0.97]"
              >
                Let’s talk
                <ArrowUpRight className="size-4" />
              </NavLink>
              <button
                type="button"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                className="grid size-10 place-items-center rounded-xl text-muted-foreground transition-[color,background-color,transform] duration-150 ease-out hover:bg-white/[0.06] hover:text-foreground active:scale-[0.97]"
              >
                <MenuGlyph open={open} />
              </button>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: EASE_OUT }}
                className="overflow-hidden"
              >
                <ul className="mt-1.5 flex flex-col p-1.5">
                  {nav.map((item, i) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.05, ease: EASE_OUT }}
                    >
                      <NavLink
                        href={to(item.href)}
                        onClick={() => setOpen(false)}
                        className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-[15px] text-muted-foreground transition-colors hover:bg-white/[0.04] hover:text-foreground"
                      >
                        {item.label}
                        <ArrowUpRight className="size-4 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                      </NavLink>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>
    </div>
  );
}

type NavLinkProps = Omit<ComponentProps<"a">, "href"> & { href: string };

/** On the homepage: a plain in-page anchor, the smooth scroll does the work. */
function HashLink(props: NavLinkProps) {
  return <a {...props} />;
}

/** Off the homepage: a client navigation home that slides back. */
function HomeLink(props: NavLinkProps) {
  return <Link {...props} transitionTypes={NAV_BACK} />;
}

/** Two-bar menu glyph that turns into an X when open. */
function MenuGlyph({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      className="size-4"
      aria-hidden
    >
      {open ? <path d="M4 4l8 8M12 4l-8 8" /> : <path d="M2.5 5.5h11M2.5 10.5h11" />}
    </svg>
  );
}
