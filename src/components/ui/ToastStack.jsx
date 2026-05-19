const tones = {
  error: 'border-rose-200 bg-rose-50 text-rose-900',
  info: 'border-slate-200 bg-white text-slate-900',
  success: 'border-emerald-200 bg-emerald-50 text-emerald-900',
}

export function ToastStack({ notifications, onDismiss }) {
  return (
    <div className="fixed right-4 top-20 z-50 grid w-[calc(100%-2rem)] gap-3 sm:w-96">
      {notifications.map((notification) => (
        <div
          className={`animate-slide-up rounded-xl border p-4 text-sm shadow-lg ${tones[notification.type]}`}
          key={notification.id}
          role="status"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-semibold">{notification.title}</p>
              {notification.message && (
                <p className="mt-1 leading-5 text-current">{notification.message}</p>
              )}
            </div>
            <button
              aria-label="Fechar notificacao"
              className="rounded-lg px-2 py-1 text-xs font-medium text-current transition hover:bg-white/70"
              onClick={() => onDismiss(notification.id)}
              type="button"
            >
              Fechar
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
