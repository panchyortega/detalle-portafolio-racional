import { cn } from "@racional/ui";
import { ASSET_LAYOUT_CLASS } from "@/modules/assets/constants/asset-detail";

export function PortfolioDetailSkeleton() {
  return (
    <div>
      <div className={cn(ASSET_LAYOUT_CLASS.columns, "animate-pulse")}>
        <div className={cn(ASSET_LAYOUT_CLASS.main, "flex flex-col gap-8")}>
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
        <div className={cn(ASSET_LAYOUT_CLASS.aside, "flex-col gap-4 @4xl/asset:flex")}>
          <span className="h-6 w-32 rounded bg-background-skeletons" />
          {Array.from({ length: 3 }).map((_, index) => (
            <span key={index} className="h-16 w-full rounded-2xl bg-background-skeletons" />
          ))}
        </div>
      </div>
    </div>
  );
}
