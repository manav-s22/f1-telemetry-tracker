const NAV_ITEMS = [
  { id: 'driver', label: 'Drivers' },
  { id: 'constructor', label: 'Constructors' },
  { id: 'results', label: 'Results' },
  { id: 'compare', label: 'Compare' },
  { id: 'progression', label: 'Progression' },
  { id: 'pace', label: 'Pace' },
  { id: 'pitstops', label: 'Pit Stops' },
  { id: 'telemetry', label: 'Telemetry' },
  { id: 'trends', label: 'Driver Trends' },
  { id: 'teamtrends', label: 'Team Trends' },
  { id: 'trackhistory', label: 'Tracks' },
]

function MobileNav({ view, onChange }) {
  return (
    <div className="md:hidden border-b border-white/10 bg-neutral-950 px-4 py-3">
      <select
        value={view}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-neutral-900 text-white px-3 py-2 rounded-lg outline-none border border-white/10"
      >
        {NAV_ITEMS.map((item) => (
          <option key={item.id} value={item.id} className="text-black">
            {item.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export default MobileNav