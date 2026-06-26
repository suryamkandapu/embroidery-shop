export default function DesignCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-stone-100 animate-pulse">
      <div className="aspect-square bg-stone-100" />
      <div className="p-3.5 flex flex-col gap-2">
        <div className="h-3.5 bg-stone-100 rounded w-3/4" />
        <div className="h-3 bg-stone-100 rounded w-1/3" />
        <div className="h-8 bg-stone-100 rounded-xl mt-1" />
      </div>
    </div>
  )
}
