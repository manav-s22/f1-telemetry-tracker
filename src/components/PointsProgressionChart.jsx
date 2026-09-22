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

function PointsProgressionChart({ data, drivers }) {
  if (!data || data.length === 0) {
    return <p className="text-white/70 text-center mt-8">No progression data available.</p>
  }

  return (
    <div className="max-w-4xl mx-auto mt-6 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl">
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
          <XAxis
            dataKey="round"
            stroke="#ffffff80"
            label={{ value: 'Round', position: 'insideBottom', offset: -5, fill: '#ffffff80' }}
          />
          <YAxis
            stroke="#ffffff80"
            label={{ value: 'Points', angle: -90, position: 'insideLeft', fill: '#ffffff80' }}
          />
          <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', color: '#fff' }} />
          <Legend />
          {drivers.map((d) => (
            <Line
              key={d.id}
              type="monotone"
              dataKey={d.id}
              name={d.name}
              stroke={d.color}
              dot={false}
              strokeWidth={2}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default PointsProgressionChart