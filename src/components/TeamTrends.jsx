import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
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

function TeamTrends() {
  const [teams, setTeams] = useState([])
  const [selectedTeam, setSelectedTeam] = useState('')
  const [trendData, setTrendData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const cacheKey = 'trends-team-list'

    if (hasCached(cacheKey)) {
      const list = getCached(cacheKey)
      setTeams(list)
      if (list.length > 0) setSelectedTeam(list[0].constructor_id)
      return
    }

    supabase
      .from('team_season_stats')
      .select('constructor_id, constructor_name')
      .then(({ data, error }) => {
        if (error) {
          console.error(error)
          return
        }
        const unique = Array.from(
          new Map(data.map((t) => [t.constructor_id, t])).values()
        )
        setTeams(unique)
        setCached(cacheKey, unique)
        if (unique.length > 0) setSelectedTeam(unique[0].constructor_id)
      })
  }, [])

  useEffect(() => {
    if (!selectedTeam) return

    const cacheKey = `team-trends-${selectedTeam}`

    if (hasCached(cacheKey)) {
      setTrendData(getCached(cacheKey))
      setLoading(false)
      return
    }

    setLoading(true)

    supabase
      .from('team_season_stats')
      .select('*')
      .eq('constructor_id', selectedTeam)
      .order('season', { ascending: true })
      .then(({ data, error }) => {
        if (error) {
          console.error(error)
          setLoading(false)
          return
        }
        setTrendData(data)
        setCached(cacheKey, data)
        setLoading(false)
      })
  }, [selectedTeam])

  const careerTotals = trendData.reduce(
    (acc, row) => ({
      wins: acc.wins + (row.wins || 0),
      podiums: acc.podiums + (row.podiums || 0),
      points: acc.points + (row.points || 0),
    }),
    { wins: 0, podiums: 0, points: 0 }
  )

  return (
    <div className="max-w-4xl mx-auto mt-6">
      <div className="flex justify-center">
        <select
          value={selectedTeam}
          onChange={(e) => setSelectedTeam(e.target.value)}
          className="bg-white/10 text-white px-4 py-2 rounded-lg outline-none"
        >
          {teams.map((t) => (
            <option key={t.constructor_id} value={t.constructor_id} className="text-black">
              {t.constructor_name}
            </option>
          ))}
        </select>
      </div>

      {loading && <p className="text-white text-center mt-8">Loading trends...</p>}

      {!loading && trendData.length > 0 && (
        <>
          <div className="grid grid-cols-3 gap-3 mt-6">
            <div className="bg-white/10 rounded-xl p-4 text-center text-white">
              <p className="text-2xl font-bold">{careerTotals.wins}</p>
              <p className="text-xs text-gray-300">Wins</p>
            </div>
            <div className="bg-white/10 rounded-xl p-4 text-center text-white">
              <p className="text-2xl font-bold">{careerTotals.podiums}</p>
              <p className="text-xs text-gray-300">Podiums</p>
            </div>
            <div className="bg-white/10 rounded-xl p-4 text-center text-white">
              <p className="text-2xl font-bold">{Math.round(careerTotals.points)}</p>
              <p className="text-xs text-gray-300">Points</p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl mt-6">
            <h3 className="text-white text-sm font-semibold mb-2">Points & Wins by Season</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                <XAxis dataKey="season" stroke="#ffffff80" />
                <YAxis stroke="#ffffff80" />
                <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', color: '#fff' }} />
                <Legend />
                <Line type="monotone" dataKey="points" name="Points" stroke="#ef4444" strokeWidth={2} />
                <Line type="monotone" dataKey="wins" name="Wins" stroke="#3b82f6" strokeWidth={2} />
                <Line type="monotone" dataKey="podiums" name="Podiums" stroke="#22c55e" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      {!loading && trendData.length === 0 && (
        <p className="text-white/70 text-center mt-8">No trend data for this team yet.</p>
      )}
    </div>
  )
}

export default TeamTrends