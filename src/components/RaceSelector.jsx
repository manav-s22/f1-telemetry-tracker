import { useState, useEffect } from 'react'

function RaceSelector({ season, selectedRace, onChange }) {
  const [races, setRaces] = useState([])

  useEffect(() => {
    fetch(`https://api.jolpi.ca/ergast/f1/${season}.json`)
      .then((res) => res.json())
      .then((data) => {
        const list = data.MRData.RaceTable.Races || []
        setRaces(list)
        if (list.length > 0) onChange(list[0].round)
      })
  }, [season])

  return (
    <div className="flex justify-center mt-4">
      <select
        value={selectedRace}
        onChange={(e) => onChange(e.target.value)}
        className="bg-white/10 text-white px-4 py-2 rounded-lg outline-none max-w-xs"
      >
        {races.map((race) => (
          <option key={race.round} value={race.round} className="text-black">
            Round {race.round} — {race.raceName}
          </option>
        ))}
      </select>
    </div>
  )
}

export default RaceSelector