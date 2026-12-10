"use client";

import {
  useEffect,
  useState,
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
} from "react";
import Link from "next/link";

/**
 * The shared project image that morphs between a card and its case-study hero.
 *
 * Why not React's <ViewTransition name share>: React only pairs an appearing
 * element that is inside the viewport at commit time, and Next scrolls to the
 * new page's top (or #hash) only after that. Cards sit far down the homepage,
 * so the hero always measured as off-screen and the morph never formed.
 * Naming the two elements ourselves lets the browser pair them by name after
 * the scroll has happened, wherever they sit.
 *
 * Only the project being travelled to/from carries the name, and only for the
 * length of one navigation, so every other card slides with its page.
 */

let morphSlug: string | null = null;

const SELECTOR = (slug: string) => `[data-morph-media="${CSS.escape(slug)}"]`;
const RELEASE_AFTER_MS = 1000;

const morphStyle = (slug: string) =>
  ({
    viewTransitionName: `project-media-${slug}`,
    viewTransitionClass: "morph",
  }) as CSSProperties;

/**
 * Call right before navigating to or from `slug`'s case study (a click, or a
 * browser back). Names the outgoing image now, before the old page is
 * captured, and tells the incoming page's image to take the same name.
 */
export function startProjectMorph(slug: string) {
  morphSlug = slug;
  const el = document.querySelector<HTMLElement>(SELECTOR(slug));
  if (el) Object.assign(el.style, morphStyle(slug));
}

export function MorphMedia({
  slug,
  className,
  children,
}: {
  slug: string;
  className?: string;
  children: ReactNode;
}) {
  // Named on arrival only when this is the project being travelled to.
  const [named, setNamed] = useState(() => morphSlug === slug);

  useEffect(() => {
    if (!named) return;
    const timer = setTimeout(() => {
      setNamed(false);
      if (morphSlug === slug) morphSlug = null;
    }, RELEASE_AFTER_MS);
    return () => clearTimeout(timer);
  }, [named, slug]);

  return (
    <div
      data-morph-media={slug}
      className={className}
      style={named ? morphStyle(slug) : undefined}
    >
      {children}
    </div>
  );
}

/** A link into a case study that carries its project image across. */
export function MorphLink({
  slug,
  onClick,
  ...props
}: ComponentProps<typeof Link> & { slug: string }) {
  return (
    <Link
      {...props}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) startProjectMorph(slug);
      }}
    />
  );
}
