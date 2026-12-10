import { ViewTransition, type ReactNode } from "react";

/**
 * Transition types for <Link transitionTypes>. Navigation is spatial: going
 * deeper (into a case study, into an edit screen) is forward, returning to the
 * list is back. Untyped navigations (browser back/forward, refreshes) do not
 * slide, so the page never moves in a direction the user did not choose.
 */
export const NAV_FORWARD = ["nav-forward"];
export const NAV_BACK = ["nav-back"];

const directional = {
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  default: "none",
};

/** Same slides on entry; an untyped entry (content replacing its loading
 * skeleton, or a browser back) rises in gently instead of popping. */
const directionalEnter = { ...directional, default: "slide-up" };

/**
 * Wrap a page's content (in page.tsx, not a layout: layouts persist across
 * navigations, so they never enter or exit) to slide it with the navigation.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={directionalEnter} exit={directional} default="none">
      {children}
    </ViewTransition>
  );
}

/** A loading skeleton: slides in like the page it stands for, then drops
 * away fast when the real content arrives. */
export function SkeletonTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={directional} exit="slide-down" default="none">
      {children}
    </ViewTransition>
  );
}
