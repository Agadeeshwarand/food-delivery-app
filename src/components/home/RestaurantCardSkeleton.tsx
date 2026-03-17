export function RestaurantCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-soft overflow-hidden animate-pulse">
      <div className="h-44 md:h-48 bg-slate-200" />
      <div className="p-4">
        <div className="h-5 bg-slate-200 rounded w-2/3" />
        <div className="mt-2 h-4 bg-slate-200 rounded w-1/2" />
        <div className="mt-4 flex items-center justify-between">
          <div className="h-3 bg-slate-200 rounded w-1/3" />
          <div className="h-3 bg-slate-200 rounded w-16" />
        </div>
      </div>
    </div>
  );
}

