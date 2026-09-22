function RaceResults({ results }) {
  if (results.length === 0) {
    return <p className="text-white/70 text-center mt-8">No results yet.</p>
  }

  return (
    <div className="max-w-3xl mx-auto mt-6 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl overflow-x-auto">
      <table className="w-full text-white text-left">
        <thead>
          <tr className="border-b border-white/20 text-sm text-gray-300">
            <th className="pb-2 pr-4">Pos</th>
            <th className="pb-2 pr-4">Driver</th>
            <th className="pb-2 pr-4">Team</th>
            <th className="pb-2">Time / Status</th>
          </tr>
        </thead>
        <tbody>
          {results.map((r) => (
            <tr key={r.position} className="border-b border-white/10">
              <td className="py-2 pr-4">{r.position}</td>
              <td className="py-2 pr-4">
                {r.Driver.givenName} {r.Driver.familyName}
              </td>
              <td className="py-2 pr-4">{r.Constructor.name}</td>
              <td className="py-2">{r.Time ? r.Time.time : r.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default RaceResults