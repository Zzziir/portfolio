import { SkeletonTransition } from "@/components/page-transition";
import { LoadingRegion, Skeleton } from "@/components/ui/skeleton";

/** Mirrors the case-study layout, so the real page lands where the eye already is. */
export default function CaseStudyLoading() {
  return (
    <SkeletonTransition>
      <LoadingRegion
        label="Loading case study"
        className="px-5 pb-24 pt-32 sm:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="mt-8 h-14 w-3/4 rounded-xl sm:h-24" />

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="flex flex-col gap-6">
              <div className="flex gap-6">
                <Skeleton className="h-10 w-24" />
                <Skeleton className="h-10 w-16" />
              </div>
              <div className="flex flex-wrap gap-2">
                {["w-16", "w-20", "w-[4.5rem]", "w-14"].map((w) => (
                  <Skeleton key={w} className={`h-7 rounded-full ${w}`} />
                ))}
              </div>
            </div>
            <div className="space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-11/12" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          </div>

          <Skeleton className="mt-12 aspect-[16/9] w-full rounded-2xl" />
        </div>
      </LoadingRegion>
    </SkeletonTransition>
  );
}
