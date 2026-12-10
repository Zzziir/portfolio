import { SkeletonTransition } from "@/components/page-transition";
import { LoadingRegion, Skeleton } from "@/components/ui/skeleton";

/** Page title + one-line hint, as every admin page opens. */
function HeadingSkeleton() {
  return (
    <>
      <Skeleton className="h-8 w-48" />
      <Skeleton className="mt-3 h-4 w-72 max-w-full" />
    </>
  );
}

/** The projects board: two groups of thumbnail rows. */
export function BoardSkeleton() {
  return (
    <SkeletonTransition>
      <LoadingRegion label="Loading projects">
        <HeadingSkeleton />
        <div className="mt-12 grid gap-12 xl:grid-cols-2 xl:gap-10">
          {[4, 5].map((rows) => (
            <div key={rows}>
              <Skeleton className="h-5 w-32" />
              <Skeleton className="mt-2 h-4 w-56" />
              <div className="mt-4 divide-y divide-white/[0.06] border-t border-white/10">
                {Array.from({ length: rows }, (_, i) => (
                  <div key={i} className="flex items-center gap-3 py-3">
                    <Skeleton className="size-8 rounded-lg" />
                    <Skeleton className="aspect-[16/10] w-16 rounded-md" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-4 w-40" />
                      <Skeleton className="h-3.5 w-4/5" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </LoadingRegion>
    </SkeletonTransition>
  );
}

/** Testimonials and inquiries: filter chips over a grid of cards. */
export function CardGridSkeleton({ label }: { label: string }) {
  return (
    <SkeletonTransition>
      <LoadingRegion label={label}>
        <HeadingSkeleton />
        <div className="mt-8 flex gap-2">
          {["w-20", "w-24", "w-20", "w-14"].map((w, i) => (
            <Skeleton key={i} className={`h-8 rounded-full ${w}`} />
          ))}
        </div>
        <div className="mt-6 grid items-start gap-4 lg:grid-cols-2 2xl:grid-cols-3">
          {Array.from({ length: 3 }, (_, i) => (
            <div
              key={i}
              className="rounded-2xl border border-white/10 bg-card p-5"
            >
              <Skeleton className="h-5 w-36" />
              <Skeleton className="mt-2 h-3.5 w-48" />
              <div className="mt-4 space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-11/12" />
                <Skeleton className="h-4 w-2/3" />
              </div>
              <Skeleton className="mt-5 h-8 w-40 rounded-lg" />
            </div>
          ))}
        </div>
      </LoadingRegion>
    </SkeletonTransition>
  );
}

/** The project editor: title, then labelled fields in two columns. */
export function FormSkeleton() {
  return (
    <SkeletonTransition>
      <LoadingRegion label="Loading project">
        <HeadingSkeleton />
        <div className="mt-10 grid gap-10 xl:grid-cols-2 xl:gap-12">
          {[0, 1].map((col) => (
            <div key={col} className="space-y-6">
              <Skeleton className="h-5 w-24" />
              {Array.from({ length: 4 }, (_, i) => (
                <div key={i} className="space-y-2">
                  <Skeleton className="h-3.5 w-28" />
                  <Skeleton className="h-10 w-full rounded-lg" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </LoadingRegion>
    </SkeletonTransition>
  );
}
