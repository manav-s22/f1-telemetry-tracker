function StandingsTable({ standings, type }) {
  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl overflow-x-auto">
      <table className="w-full text-white text-left">
        <thead>
          <tr className="border-b border-white/20 text-sm text-gray-300">
            <th className="pb-2 pr-4">Pos</th>
            <th className="pb-2 pr-4">{type === 'driver' ? 'Driver' : 'Team'}</th>
            <th className="pb-2 pr-4">Points</th>
            <th className="pb-2">Wins</th>
          </tr>
        </thead>
        <tbody>
          {standings.map((entry) => (
            <tr key={entry.position} className="border-b border-white/10">
              <td className="py-2 pr-4">{entry.position}</td>
              <td className="py-2 pr-4">
                {type === 'driver'
                  ? `${entry.Driver.givenName} ${entry.Driver.familyName}`
                  : entry.Constructor.name}
              </td>
              <td className="py-2 pr-4">{entry.points}</td>
              <td className="py-2">{entry.wins}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default StandingsTable