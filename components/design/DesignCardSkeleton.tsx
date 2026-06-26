export default function DesignCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-stone-100 animate-pulse">
      <div className="aspect-square bg-stone-100" />
      <div className="p-3.5 flex flex-col gap-2.5">
        <div>
          <div className="h-4 bg-stone-100 rounded w-3/4 mb-1.5" />
          <div className="h-3 bg-stone-100 rounded w-1/2" />
        </div>
        <div className="h-8 bg-stone-100 rounded-xl" />
      </div>
    </div>
  )
}
