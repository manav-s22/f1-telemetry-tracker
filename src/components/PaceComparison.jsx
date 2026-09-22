import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

import { formatLapTime } from '../utils/formatTime'

function PaceComparison({ data }) {
  if (!data || data.length === 0) {
    return <p className="text-white/70 text-center mt-8">No pace data available.</p>
  }

  return (
    <div className="max-w-4xl mx-auto mt-6 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl overflow-x-auto">
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
          <XAxis dataKey="driver" stroke="#ffffff80" />
          <YAxis
  stroke="#ffffff80"
  label={{ value: 'Time', angle: -90, position: 'insideLeft', fill: '#ffffff80' }}
  tickFormatter={formatLapTime}
/>
<Tooltip
  contentStyle={{ backgroundColor: '#1f2937', border: 'none', color: '#fff' }}
  formatter={(value) => formatLapTime(value)}
/>
          <Legend />
          <Bar dataKey="quali" name="Qualifying Best Lap" fill="#3b82f6" />
          <Bar dataKey="racePace" name="Avg Race Lap" fill="#ef4444" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default PaceComparison