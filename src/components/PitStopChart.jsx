import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

function PitStopChart({ data, raceResults }) {
  if (!data || data.length === 0) {
    return <p className="text-white/70 text-center mt-8">No pit stop data available.</p>
  }

  const labeled = data.map((d) => {
    const match = raceResults.find((r) => r.Driver.driverId === d.driverId)
    return {
      ...d,
      name: match ? match.Driver.code || match.Driver.familyName : d.driverId,
    }
  })

  return (
    <div className="max-w-4xl mx-auto mt-6 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl overflow-x-auto">
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={labeled}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
          <XAxis dataKey="name" stroke="#ffffff80" />
          <YAxis
            stroke="#ffffff80"
            label={{ value: 'Total Pit Time (s)', angle: -90, position: 'insideLeft', fill: '#ffffff80' }}
          />
          <Tooltip
            contentStyle={{ backgroundColor: '#1f2937', border: 'none', color: '#fff' }}
            formatter={(value, name, props) => [`${value}s (${props.payload.count} stops)`, 'Total Time']}
          />
          <Bar dataKey="totalTime" name="Total Pit Time" fill="#eab308" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default PitStopChart