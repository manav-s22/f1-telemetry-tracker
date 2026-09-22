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

function LapTimeChart({ data, name1, name2 }) {
  if (data.length === 0) {
    return <p className="text-white/70 text-center mt-8">No lap data available.</p>
  }

  return (
    <div className="max-w-3xl mx-auto mt-6 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl">
      <ResponsiveContainer width="100%" height={350}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
          <XAxis dataKey="lap" stroke="#ffffff80" label={{ value: 'Lap', position: 'insideBottom', offset: -5, fill: '#ffffff80' }} />
          <YAxis stroke="#ffffff80" tickFormatter={formatLapTime} />
          <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', color: '#fff' }}
  formatter={(value) => formatLapTime(value)}/>
          <Legend />
          <Line type="monotone" dataKey="driver1Time" name={name1} stroke="#ef4444" dot={false} strokeWidth={2} />
          <Line type="monotone" dataKey="driver2Time" name={name2} stroke="#3b82f6" dot={false} strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default LapTimeChart