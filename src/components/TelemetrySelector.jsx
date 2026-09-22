function TelemetrySelector({ laps, selectedFile, onChange }) {
  return (
    <div className="flex justify-center mt-4">
      <select
        value={selectedFile}
        onChange={(e) => onChange(e.target.value)}
        className="bg-white/10 text-white px-4 py-2 rounded-lg outline-none max-w-xs"
      >
        {laps.map((lap) => (
          <option key={lap.file} value={lap.file} className="text-black">
            {lap.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export default TelemetrySelector