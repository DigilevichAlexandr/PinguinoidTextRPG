interface MusicToggleProps {
  enabled: boolean
  onToggle: () => void
}

export function MusicToggle({ enabled, onToggle }: MusicToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      title={enabled ? 'Выключить музыку' : 'Включить музыку'}
      aria-label={enabled ? 'Выключить музыку' : 'Включить музыку'}
      className="fixed right-4 bottom-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-ice-800/60 bg-ice-900/80 text-lg backdrop-blur-sm transition hover:border-ice-200/40 hover:bg-ice-800/60 active:scale-95"
    >
      {enabled ? '🔊' : '🔇'}
    </button>
  )
}
