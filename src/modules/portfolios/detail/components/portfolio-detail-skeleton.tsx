import { cn } from "@racional/ui";
import { PAGE_WIDTH_CLASS } from "@/lib/page-width";

export function PortfolioDetailSkeleton() {
  return (
    <div className={PAGE_WIDTH_CLASS.container}>
      <div className={cn(PAGE_WIDTH_CLASS.width, PAGE_WIDTH_CLASS.columns, "grid animate-pulse pt-6")}>
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-4">
            <span className="size-22 shrink-0 rounded-full bg-background-skeletons" />
            <div className="flex flex-col gap-3">
              <span className="h-4 w-40 rounded bg-background-skeletons" />
              <span className="h-8 w-48 rounded bg-background-skeletons" />
            </div>
          </div>
          <div className="h-64 w-full rounded-2xl bg-background-skeletons" />
          <div className="flex flex-col gap-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <span key={index} className="h-16 w-full rounded-2xl bg-background-skeletons" />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <span className="h-6 w-32 rounded bg-background-skeletons" />
          {Array.from({ length: 3 }).map((_, index) => (
            <span key={index} className="h-16 w-full rounded-2xl bg-background-skeletons" />
          ))}
        </div>
      </div>
    </div>
  );
}
