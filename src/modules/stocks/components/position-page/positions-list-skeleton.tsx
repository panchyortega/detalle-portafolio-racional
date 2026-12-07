const ROWS = Array.from({ length: 8 }, (_, index) => index);

export function PositionsListSkeleton() {
  return (
    <div className="flex animate-pulse flex-col">
      <div className="flex flex-col gap-2 px-5 py-6">
        <div className="size-9 rounded-full bg-background-skeletons" />
        <div className="h-5 w-24 rounded-lg bg-background-skeletons" />
        <div className="h-8 w-40 rounded-lg bg-background-skeletons" />
        <div className="h-5 w-32 rounded-lg bg-background-skeletons" />
      </div>
      <div className="flex flex-col gap-2 px-5 py-3">
        <div className="h-4 w-14 rounded-lg bg-background-skeletons" />
        <div className="h-8 w-full rounded-full bg-background-skeletons" />
      </div>
      <div className="flex flex-col gap-2 px-4">
        {ROWS.map((row) => (
          <div key={row} className="h-14 w-full rounded-lg bg-background-skeletons" />
        ))}
      </div>
    </div>
  );
}
