export default function ForecastSkeleton() {
  return (
    <div className="glass rounded-3xl p-5 sm:p-6 animate-fade-in delay-100">
      <div className="skeleton h-5 w-36 rounded-lg mb-5" />
      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="skeleton h-28 rounded-xl" />
        ))}
      </div>
    </div>
  )
}
