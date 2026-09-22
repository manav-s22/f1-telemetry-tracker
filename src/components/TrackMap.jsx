function TrackMap({ data }) {
  if (!data || data.length === 0) {
    return <p className="text-white/70 text-center mt-8">No position data available.</p>
  }

  // Find the bounding box of the track so we can scale it to fit the SVG viewbox
  const xs = data.map((p) => p.x)
  const ys = data.map((p) => p.y)
  const minX = Math.min(...xs)
  const maxX = Math.max(...xs)
  const minY = Math.min(...ys)
  const maxY = Math.max(...ys)

  const width = 800
  const height = 600
  const padding = 40

  const scaleX = (x) =>
    padding + ((x - minX) / (maxX - minX)) * (width - padding * 2)
  const scaleY = (y) =>
    height - padding - ((y - minY) / (maxY - minY)) * (height - padding * 2)

  const maxSpeed = Math.max(...data.map((p) => p.speed))
  const minSpeed = Math.min(...data.map((p) => p.speed))

  const getColor = (speed) => {
    const ratio = (speed - minSpeed) / (maxSpeed - minSpeed)
    // Blend from blue (slow) through green to red (fast)
    if (ratio < 0.5) {
      const t = ratio * 2
      const r = Math.round(59 + t * (34 - 59))
      const g = Math.round(130 + t * (197 - 130))
      const b = Math.round(246 + t * (94 - 246))
      return `rgb(${r},${g},${b})`
    } else {
      const t = (ratio - 0.5) * 2
      const r = Math.round(34 + t * (239 - 34))
      const g = Math.round(197 + t * (68 - 197))
      const b = Math.round(94 + t * (68 - 94))
      return `rgb(${r},${g},${b})`
    }
  }

  return (
    <div className="max-w-3xl mx-auto mt-6 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl">
      <h3 className="text-white text-sm font-semibold mb-2 text-center">
        Track Map — colored by speed
      </h3>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
        {data.slice(0, -1).map((point, i) => {
          const next = data[i + 1]
          return (
            <line
              key={i}
              x1={scaleX(point.x)}
              y1={scaleY(point.y)}
              x2={scaleX(next.x)}
              y2={scaleY(next.y)}
              stroke={getColor(point.speed)}
              strokeWidth={4}
              strokeLinecap="round"
            />
          )
        })}
      </svg>
      <div className="flex justify-between text-xs text-gray-300 mt-2 px-2">
        <span>🔵 Slow ({Math.round(minSpeed)} km/h)</span>
        <span>🔴 Fast ({Math.round(maxSpeed)} km/h)</span>
      </div>
    </div>
  )
}

export default TrackMap