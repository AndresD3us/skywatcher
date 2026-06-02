export default function PageLoader() {
  return (
    <div className="min-h-dvh flex items-center justify-center bg-sky-950">
      <div className="flex flex-col items-center gap-4">
        <span className="text-5xl animate-float">🌤</span>
        <p className="text-white/40 text-sm font-medium tracking-widest uppercase">Cargando…</p>
      </div>
    </div>
  )
}
