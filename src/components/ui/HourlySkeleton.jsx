export default function HourlySkeleton() {
  return (
    <div className="glass rounded-3xl p-5 sm:p-6 animate-fade-in delay-200">
      <div className="skeleton h-5 w-40 rounded-lg mb-5" />
      <div className="flex gap-3 overflow-hidden">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="skeleton h-28 w-20 shrink-0 rounded-xl" />
        ))}
      </div>
    </div>
  )
}
