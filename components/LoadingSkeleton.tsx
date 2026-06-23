function Bone({ className = '' }: { className?: string }) {
  return (
    <div
      className={`rounded-xl bg-white/8 animate-pulse ${className}`}
      aria-hidden="true"
    />
  );
}

export function LoadingSkeleton() {
  return (
    <div className="space-y-8 animate-in fade-in duration-300" aria-label="Loading weather data">
      {/* Hero temperature area */}
      <div className="flex items-start justify-between pt-2">
        <div className="space-y-4">
          <Bone className="h-3.5 w-16 rounded-full" />
          <Bone className="h-32 w-52 rounded-2xl" />
          <Bone className="h-5 w-40 rounded-full" />
          <Bone className="h-4 w-28 rounded-full" />
        </div>
        <Bone className="h-28 w-28 rounded-3xl mt-4" />
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Bone key={i} className="h-[72px] rounded-2xl" />
        ))}
      </div>

      {/* Divider */}
      <div className="h-px bg-white/8" />

      {/* Hourly row */}
      <div className="space-y-4">
        <Bone className="h-3.5 w-28 rounded-full" />
        <div className="flex gap-3 overflow-hidden">
          {Array.from({ length: 8 }).map((_, i) => (
            <Bone key={i} className="h-[100px] w-[72px] flex-shrink-0 rounded-2xl" />
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-white/8" />

      {/* Daily list */}
      <div className="space-y-4">
        <Bone className="h-3.5 w-28 rounded-full" />
        <div className="space-y-2">
          {Array.from({ length: 7 }).map((_, i) => (
            <Bone key={i} className="h-[52px] rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
  );
}
