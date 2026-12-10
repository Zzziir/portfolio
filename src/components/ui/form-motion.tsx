"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EASE_OUT } from "@/lib/motion";

/**
 * Motion for the moments around a submit: the button saying it heard you, the
 * form handing over to its result, errors arriving without a jolt. Exits are
 * faster than entrances so the old state never competes with the new one.
 */

/** A small, quick spinner: a faster spin reads as a faster wait. */
export function Spinner({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
      className={`size-4 animate-spin [animation-duration:700ms] ${className ?? ""}`}
    >
      <circle
        cx="8"
        cy="8"
        r="6.25"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="1.75"
      />
      <path
        d="M14.25 8A6.25 6.25 0 0 0 8 1.75"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * A button label that swaps between idle and busy text with a short blurred
 * crossfade, the busy side carrying a spinner. Keeps one label in the
 * accessibility tree at a time.
 */
export function PendingLabel({
  pending,
  idle,
  busy,
}: {
  pending: boolean;
  idle: ReactNode;
  busy: ReactNode;
}) {
  const reduce = useReducedMotion();
  const offset = reduce ? 0 : 6;
  return (
    <span className="relative inline-grid place-items-center">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={pending ? "busy" : "idle"}
          className="inline-flex items-center justify-center gap-2"
          initial={{ opacity: 0, y: offset, filter: "blur(2px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{
            opacity: 0,
            y: -offset,
            filter: "blur(2px)",
            transition: { duration: 0.12 },
          }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
        >
          {pending && <Spinner />}
          {pending ? busy : idle}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * Hands a form over to its result: the form leaves quickly (fade, slight
 * shrink, blur), then the result settles in. `stateKey` decides which child
 * is current.
 */
export function FormSwap({
  stateKey,
  children,
}: {
  stateKey: string;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={stateKey}
        initial={{ opacity: 0, y: reduce ? 0 : 12, filter: "blur(4px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{
          opacity: 0,
          scale: reduce ? 1 : 0.98,
          filter: "blur(4px)",
          transition: { duration: 0.16, ease: EASE_OUT },
        }}
        transition={{ duration: 0.32, ease: EASE_OUT }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

/** A check that draws itself inside its ring: the "it worked" beat. */
export function SuccessCheck() {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className="grid size-11 place-items-center rounded-full border border-white/10 bg-background/50"
      initial={reduce ? false : { scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", duration: 0.5, bounce: 0.3, delay: 0.1 }}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="size-5 text-foreground"
        aria-hidden
      >
        <motion.path
          d="m5 13 4 4L19 7"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.35, ease: EASE_OUT, delay: 0.25 }}
        />
      </svg>
    </motion.div>
  );
}

/** An inline error that opens its own space instead of shoving the form. */
export function FormError({
  message,
  className,
}: {
  message: string | null;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.div
          key="error"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0, transition: { duration: 0.15 } }}
          transition={{ duration: reduce ? 0 : 0.22, ease: EASE_OUT }}
          className="overflow-hidden"
        >
          <p role="alert" className={className}>
            {message}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
