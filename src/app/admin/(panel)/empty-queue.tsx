"use client";

import { AnimatePresence, motion } from "motion/react";

/** The empty-queue note waits for the last card to finish leaving. */
export function EmptyQueue({ show, children }: { show: boolean; children: string }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.p
          className="mt-4 text-sm text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: 0.2, duration: 0.2 } }}
          exit={{ opacity: 0, transition: { duration: 0.1 } }}
        >
          {children}
        </motion.p>
      )}
    </AnimatePresence>
  );
}
