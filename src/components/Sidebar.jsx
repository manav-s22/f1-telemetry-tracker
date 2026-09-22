const NAV_ITEMS = [
  { id: 'driver', label: 'Drivers' },
  { id: 'constructor', label: 'Constructors' },
  { id: 'results', label: 'Race Results' },
  { id: 'compare', label: 'Compare Laps' },
  { id: 'progression', label: 'Points Progression' },
  { id: 'pace', label: 'Pace Comparison' },
  { id: 'pitstops', label: 'Pit Stops' },
  { id: 'telemetry', label: 'Telemetry' },
  { id: 'trends', label: 'Driver Trends' },
  { id: 'teamtrends', label: 'Team Trends' },
  { id: 'trackhistory', label: 'Track History' },
]

function Sidebar({ view, onChange }) {
  return (
    <div className="w-56 shrink-0 bg-neutral-950 border-r border-white/10 min-h-screen py-6 px-3 hidden md:block">
      <div className="px-3 mb-8">
        <h1 className="text-xl font-bold text-white tracking-tight">
          FAST<span className="text-red-500">LYTICS</span>
        </h1>
      </div>

      <nav className="space-y-1">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
              view === item.id
                ? 'bg-red-600/10 text-red-400 border-l-2 border-red-500'
                : 'text-neutral-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  )
}

export default Sidebar