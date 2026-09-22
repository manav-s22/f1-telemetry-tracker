import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

function TelemetryChart({ data }) {
  if (!data || data.length === 0) {
    return <p className="text-white/70 text-center mt-8">No telemetry data available.</p>
  }

  return (
    <div className="max-w-4xl mx-auto mt-6 space-y-4">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl">
        <h3 className="text-white text-sm font-semibold mb-2">Speed (km/h)</h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
            <XAxis
              dataKey="distance"
              stroke="#ffffff80"
              label={{ value: 'Distance (m)', position: 'insideBottom', offset: -5, fill: '#ffffff80' }}
            />
            <YAxis stroke="#ffffff80" />
            <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', color: '#fff' }} />
            <Line type="monotone" dataKey="speed" stroke="#ef4444" dot={false} strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl">
        <h3 className="text-white text-sm font-semibold mb-2">Throttle (%)</h3>
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
            <XAxis dataKey="distance" stroke="#ffffff80" />
            <YAxis stroke="#ffffff80" domain={[0, 100]} />
            <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', color: '#fff' }} />
            <Line type="monotone" dataKey="throttle" stroke="#22c55e" dot={false} strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl">
        <h3 className="text-white text-sm font-semibold mb-2">Brake Intensity (relative)</h3>
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
            <XAxis dataKey="distance" stroke="#ffffff80" />
            <YAxis stroke="#ffffff80" domain={[0, 100]} />
            <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', color: '#fff' }} />
            <Line type="monotone" dataKey="brakeIntensity" stroke="#3b82f6" dot={false} strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl">
        <h3 className="text-white text-sm font-semibold mb-2">Gear</h3>
        <ResponsiveContainer width="100%" height={150}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
            <XAxis dataKey="distance" stroke="#ffffff80" />
            <YAxis stroke="#ffffff80" domain={[1, 8]} ticks={[1, 2, 3, 4, 5, 6, 7, 8]} />
            <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', color: '#fff' }} />
            <Line type="stepAfter" dataKey="gear" stroke="#eab308" dot={false} strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default TelemetryChart