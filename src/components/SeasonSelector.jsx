function SeasonSelector({ season, onChange }) {
  const years = []
  const currentYear = new Date().getFullYear()
  
  for (let y = currentYear; y >= 1994; y--) {
    years.push(y)
  }

  return (
    <div className="flex justify-center mt-6">
      <select
        value={season}
        onChange={(e) => onChange(e.target.value)}
        className="bg-white/10 text-white px-4 py-2 rounded-lg outline-none"
      >
        {years.map((y) => (
          <option key={y} value={y} className="text-black">
            {y}
          </option>
        ))}
      </select>
    </div>
  )
}

export default SeasonSelector