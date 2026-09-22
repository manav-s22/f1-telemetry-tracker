import { useState, useEffect } from 'react'
import { getCached, setCached, hasCached } from '../utils/cache'

function CircuitSelector({ selectedCircuit, onChange }) {
  const [circuits, setCircuits] = useState([])

  useEffect(() => {
    const cacheKey = 'circuits-list'

    if (hasCached(cacheKey)) {
      const list = getCached(cacheKey)
      setCircuits(list)
      if (!selectedCircuit && list.length > 0) onChange(list[0].circuitId)
      return
    }

    // Circuits list is paginated; fetch all pages
    const fetchAllCircuits = async () => {
      let offset = 0
      let all = []
      let total = null

      while (total === null || offset < total) {
        const res = await fetch(`https://api.jolpi.ca/ergast/f1/circuits.json?limit=100&offset=${offset}`)
        const data = await res.json()
        total = parseInt(data.MRData.total)
        all = all.concat(data.MRData.CircuitTable.Circuits)
        offset += 100
      }

      const sorted = all.sort((a, b) => a.circuitName.localeCompare(b.circuitName))
      setCircuits(sorted)
      setCached(cacheKey, sorted)
      if (sorted.length > 0) onChange(sorted[0].circuitId)
    }

    fetchAllCircuits()
  }, [])

  return (
    <div className="flex justify-center mt-4">
      <select
        value={selectedCircuit}
        onChange={(e) => onChange(e.target.value)}
        className="bg-white/10 text-white px-4 py-2 rounded-lg outline-none max-w-xs"
      >
        {circuits.map((c) => (
          <option key={c.circuitId} value={c.circuitId} className="text-black">
            {c.circuitName}
          </option>
        ))}
      </select>
    </div>
  )
}

export default CircuitSelector