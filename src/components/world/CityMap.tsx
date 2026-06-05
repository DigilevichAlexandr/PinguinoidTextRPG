import { getLocation, getTravelConnections, getVisibleLocations } from '../../data/world'

interface CityMapProps {
  currentLocationId: string
  unlockedHiddenIds: string[]
  onTravel: (locationId: string) => void
}

const MAP_LAYOUT: Record<string, { row: number; col: number }> = {
  apartment: { row: 1, col: 1 },
  doshirachny: { row: 1, col: 2 },
  metro: { row: 2, col: 2 },
  'last-salary-cafe': { row: 1, col: 3 },
  'employment-center': { row: 2, col: 1 },
  'unemployed-park': { row: 3, col: 1 },
  'abandoned-bc': { row: 3, col: 2 },
  'it-district': { row: 2, col: 3 },
  'order-hideout': { row: 3, col: 3 },
  'hr-basement': { row: 4, col: 1 },
  'rooftop-antenna': { row: 1, col: 4 },
}

export function CityMap({
  currentLocationId,
  unlockedHiddenIds,
  onTravel,
}: CityMapProps) {
  const current = getLocation(currentLocationId)
  const visible = getVisibleLocations(unlockedHiddenIds)
  const connections = current
    ? getTravelConnections(currentLocationId, unlockedHiddenIds)
    : []

  const mapLocations = visible.filter((loc) => MAP_LAYOUT[loc.id])

  return (
    <div className="rounded-xl border border-ice-800/50 bg-ice-900/40 p-4 backdrop-blur-sm">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-ice-200">
        Карта Грустнограда
      </h2>

      <div
        className="mb-4 grid gap-1.5"
        style={{
          gridTemplateColumns: `repeat(${Math.max(3, ...mapLocations.map((l) => MAP_LAYOUT[l.id]?.col ?? 1))}, minmax(0, 1fr))`,
        }}
      >
        {mapLocations.map((loc) => {
          const pos = MAP_LAYOUT[loc.id]
          if (!pos) return null

          const isHere = loc.id === currentLocationId
          const canTravel = connections.includes(loc.id)
          const isHidden = unlockedHiddenIds.includes(loc.id)

          return (
            <button
              key={loc.id}
              type="button"
              disabled={!canTravel && !isHere}
              onClick={() => canTravel && onTravel(loc.id)}
              title={loc.name}
              style={{ gridRow: pos.row, gridColumn: pos.col }}
              className={`rounded-lg px-1 py-2 text-center text-[10px] leading-tight transition ${
                isHere
                  ? 'bg-ice-700/60 font-semibold text-ice-100 ring-1 ring-ice-400/50'
                  : canTravel
                    ? isHidden
                      ? 'bg-purple-900/40 text-purple-200 hover:bg-purple-900/60'
                      : 'bg-slate-800/60 text-slate-300 hover:bg-ice-800/40 hover:text-ice-100'
                    : 'cursor-default bg-slate-900/40 text-slate-600'
              }`}
            >
              {shortName(loc.name)}
            </button>
          )
        })}
      </div>

      {current && (
        <p className="text-xs text-slate-500">
          Вы здесь: <span className="text-slate-400">{current.name}</span>
        </p>
      )}
    </div>
  )
}

function shortName(name: string): string {
  const shorts: Record<string, string> = {
    'Квартира Пингвиноида': 'Квартира',
    'Центр занятости': 'Центр',
    'Магазин «Доширачный Рай»': 'Доширак',
    'Парк Безработных': 'Парк',
    'Заброшенный бизнес-центр': 'Бизнес-ц.',
    'Кафе «Последняя Зарплата»': 'Кафе',
    Метро: 'Метро',
    'Район элитных айтишников': 'Айти-район',
    'Убежище Ордена': 'Орден',
    'Подвал Центра занятости': 'Подвал',
    'Крыша «Айсберг Плаза»': 'Крыша',
  }
  return shorts[name] ?? name
}
