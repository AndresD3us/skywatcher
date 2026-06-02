export default function EmptyState({ title, description, icon, children }) {
  return (
    <div className="flex flex-col items-center justify-center gap-5 py-20 px-6 text-center animate-fade-up">
      <div className="relative">
        <div className="absolute inset-0 blur-3xl bg-sky-500/10 rounded-full scale-150" aria-hidden="true" />
        <span className="relative text-6xl sm:text-7xl select-none animate-float" aria-hidden="true">
          {icon ?? '🌍'}
        </span>
      </div>

      <div className="max-w-xs">
        <h2 className="font-display text-2xl text-white mb-2">{title}</h2>
        <p className="text-sm text-white/40 leading-relaxed">{description}</p>
      </div>

      {children && <div className="mt-2">{children}</div>}
    </div>
  )
}
