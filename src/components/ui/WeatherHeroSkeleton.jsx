export default function WeatherHeroSkeleton() {
  return (
    <div className="glass rounded-3xl p-6 sm:p-8 animate-fade-in">
      <div className="flex flex-col gap-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <div className="skeleton h-7 w-40 rounded-lg" />
            <div className="skeleton h-4 w-24 rounded-lg" />
          </div>
          <div className="skeleton h-9 w-9 rounded-xl" />
        </div>

        <div className="skeleton h-24 w-52 rounded-2xl" />

        <div className="space-y-2">
          <div className="skeleton h-5 w-32 rounded-lg" />
          <div className="skeleton h-4 w-48 rounded-lg" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton h-20 rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  )
}
