export default function ErrorMessage({ message, onRetry, onDismiss }) {
  return (
    <div className="glass rounded-2xl p-5 border border-red-500/20 animate-scale-in" role="alert">
      <div className="flex items-start gap-3">
        <span className="text-red-400 shrink-0 mt-0.5" aria-hidden="true">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 8v4m0 4h.01"/>
          </svg>
        </span>

        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-red-300">Algo salió mal</p>
          <p className="text-xs text-white/40 mt-1 leading-relaxed">{message}</p>
        </div>

        {onDismiss && (
          <button
            onClick={onDismiss}
            className="shrink-0 text-white/30 hover:text-white/60 transition-colors"
            aria-label="Cerrar"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        )}
      </div>

      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-3 ml-8 text-xs font-medium text-sky-400 hover:text-sky-300 transition-colors underline underline-offset-2"
        >
          Intentar de nuevo
        </button>
      )}
    </div>
  )
}
