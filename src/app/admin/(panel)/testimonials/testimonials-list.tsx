"use client";

import { useMemo, useOptimistic, useState, useTransition } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Testimonial, TestimonialStatus } from "@/lib/testimonials";
import { listItemMotion } from "@/lib/motion";
import { updateTestimonialStatus } from "../actions";
import { EmptyQueue } from "../empty-queue";

type StatusChange = { id: string; status: TestimonialStatus };

type Filter = "all" | TestimonialStatus;

/** "Rejected" is the `hidden` status: off the site, recoverable. */
const FILTERS: { value: Filter; label: string }[] = [
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "hidden", label: "Rejected" },
  { value: "all", label: "All" },
];

export function TestimonialsList({ items: saved }: { items: Testimonial[] }) {
  const [filter, setFilter] = useState<Filter>("pending");
  // Apply a decision immediately so the card leaves its queue on click; the
  // server's answer replaces it (or restores the card if the save failed).
  const [items, applyChange] = useOptimistic(
    saved,
    (state, change: StatusChange) =>
      state.map((t) => (t.id === change.id ? { ...t, status: change.status } : t)),
  );

  const visible = useMemo(
    () =>
      filter === "all" ? items : items.filter((t) => t.status === filter),
    [items, filter],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {FILTERS.map(({ value: f, label }) => {
          const count =
            f === "all" ? items.length : items.filter((t) => t.status === f).length;
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-3 py-1.5 text-sm capitalize transition-colors ${
                active
                  ? "border-transparent bg-foreground text-background"
                  : "border-white/10 text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
              }`}
            >
              {label} <span className="opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <ul className="mt-6 grid items-start gap-4 lg:grid-cols-2 2xl:grid-cols-3">
        <AnimatePresence initial={false}>
          {visible.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} onChange={applyChange} />
          ))}
        </AnimatePresence>
      </ul>
      <EmptyQueue show={visible.length === 0}>No feedback here yet.</EmptyQueue>
    </div>
  );
}

function TestimonialCard({
  testimonial,
  onChange,
}: {
  testimonial: Testimonial;
  onChange: (change: StatusChange) => void;
}) {
  const [pending, startTransition] = useTransition();
  const isPending = testimonial.status === "pending";

  function onChangeStatus(status: TestimonialStatus) {
    startTransition(async () => {
      onChange({ id: testimonial.id, status });
      await updateTestimonialStatus(testimonial.id, status);
    });
  }

  return (
    <motion.li
      {...listItemMotion}
      className={`rounded-2xl border bg-card p-5 transition-opacity ${
        pending ? "opacity-60" : ""
      } ${isPending ? "border-[color:var(--brand)]/40" : "border-white/10"}`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 className="text-lg font-semibold text-foreground">
          {testimonial.name}
        </h2>
        <time
          className="text-xs text-muted-foreground"
          dateTime={testimonial.created_at}
        >
          {formatDate(testimonial.created_at)}
        </time>
      </div>

      <p className="mt-0.5 text-sm text-muted-foreground">{testimonial.title}</p>

      <blockquote className="mt-3 whitespace-pre-wrap text-[15px] leading-relaxed text-foreground/90">
        {testimonial.quote}
      </blockquote>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {testimonial.status !== "approved" && (
          <button
            type="button"
            disabled={pending}
            onClick={() => onChangeStatus("approved")}
            className="rounded-lg bg-foreground px-3 py-1.5 text-sm font-medium text-background transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.97] disabled:opacity-60"
          >
            Approve
          </button>
        )}
        {testimonial.status !== "hidden" && (
          <button
            type="button"
            disabled={pending}
            onClick={() => onChangeStatus("hidden")}
            className="rounded-lg border border-white/10 px-3 py-1.5 text-sm text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-white/[0.04] hover:text-foreground active:scale-[0.97] disabled:opacity-60"
          >
            {testimonial.status === "approved" ? "Unpublish" : "Reject"}
          </button>
        )}
        {testimonial.status !== "pending" && (
          <span className="ml-auto text-xs text-muted-foreground">
            {testimonial.status === "approved" ? "On the homepage" : "Rejected"}
          </span>
        )}
      </div>
    </motion.li>
  );
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}
