function DriverPicker({ drivers, driver1, driver2, onChange1, onChange2 }) {
  return (
    <div className="flex flex-wrap justify-center gap-3 mt-4">
      <select
        value={driver1}
        onChange={(e) => onChange1(e.target.value)}
        className="bg-white/10 text-white px-4 py-2 rounded-lg outline-none"
      >
        {drivers.map((d) => (
          <option key={d.Driver.driverId} value={d.Driver.driverId} className="text-black">
            {d.Driver.givenName} {d.Driver.familyName}
          </option>
        ))}
      </select>

      <span className="text-white self-center">vs</span>

      <select
        value={driver2}
        onChange={(e) => onChange2(e.target.value)}
        className="bg-white/10 text-white px-4 py-2 rounded-lg outline-none"
      >
        {drivers.map((d) => (
          <option key={d.Driver.driverId} value={d.Driver.driverId} className="text-black">
            {d.Driver.givenName} {d.Driver.familyName}
          </option>
        ))}
      </select>
    </div>
  )
}

export default DriverPicker