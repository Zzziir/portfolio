import { cn } from "@/lib/utils";

/** A placeholder block with a soft shimmer (the `.skeleton` class in
 * globals.css). Purely visual: wrap a set of them in <LoadingRegion>. */
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn("skeleton rounded-md", className)} />;
}

/** Announces a loading state once to assistive tech, then holds skeletons. */
export function LoadingRegion({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div role="status" aria-live="polite" className={className}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}
