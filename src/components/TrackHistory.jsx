import { useState, useEffect } from 'react'
import { getCached, setCached, hasCached } from '../utils/cache'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { formatLapTime } from '../utils/formatTime'

function timeToSeconds(timeStr) {
  const [minutes, seconds] = timeStr.split(':')
  return parseFloat(minutes) * 60 + parseFloat(seconds)
}

function TrackHistory({ circuitId }) {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!circuitId) return

    const cacheKey = `track-history-${circuitId}`

    if (hasCached(cacheKey)) {
      setHistory(getCached(cacheKey))
      setLoading(false)
      return
    }

    setLoading(true)

    const fetchHistory = async () => {
      let offset = 0
      let all = []
      let total = null

      while (total === null || offset < total) {
        const res = await fetch(
          `https://api.jolpi.ca/ergast/f1/circuits/${circuitId}/results.json?limit=100&offset=${offset}`
        )
        const data = await res.json()
        total = parseInt(data.MRData.total)
        all = all.concat(data.MRData.RaceTable.Races)
        offset += 100
      }

      const byYear = {}
      all.forEach((race) => {
        const year = race.season
        const results = race.Results || []

        results.forEach((r) => {
          if (r.FastestLap?.rank === '1') {
            byYear[year] = {
              year: parseInt(year),
              fastestLapSeconds: timeToSeconds(r.FastestLap.Time.time),
              driver: r.Driver.familyName,
            }
          }
        })
      })

      const sorted = Object.values(byYear).sort((a, b) => a.year - b.year)
      setHistory(sorted)
      setCached(cacheKey, sorted)
      setLoading(false)
    }

    fetchHistory()
  }, [circuitId])

  if (loading) {
    return <p className="text-white text-center mt-8">Loading track history...</p>
  }

  if (history.length === 0) {
    return <p className="text-white/70 text-center mt-8">No historical data for this circuit.</p>
  }

  return (
    <div className="max-w-4xl mx-auto mt-6 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl">
      <h3 className="text-white text-sm font-semibold mb-2">Fastest Race Lap by Year</h3>
      <ResponsiveContainer width="100%" height={350}>
        <LineChart data={history}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
          <XAxis dataKey="year" stroke="#ffffff80" />
          <YAxis stroke="#ffffff80" tickFormatter={formatLapTime} />
          <Tooltip
            contentStyle={{ backgroundColor: '#1f2937', border: 'none', color: '#fff' }}
            formatter={(value, name, props) => [
              `${formatLapTime(value)} (${props.payload.driver})`,
              'Fastest Lap',
            ]}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="fastestLapSeconds"
            name="Fastest Lap"
            stroke="#ef4444"
            strokeWidth={2}
            dot={{ r: 3 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default TrackHistory