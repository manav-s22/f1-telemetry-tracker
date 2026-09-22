import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import MobileNav from './components/MobileNav'
import StandingsTable from './components/StandingsTable'
import SeasonSelector from './components/SeasonSelector'
import RaceSelector from './components/RaceSelector'
import RaceResults from './components/RaceResults'
import DriverPicker from './components/DriverPicker'
import LapTimeChart from './components/LapTimeChart'
import PointsProgressionChart from './components/PointsProgressionChart'
import PaceComparison from './components/PaceComparison'
import PitStopChart from './components/PitStopChart'
import TelemetrySelector from './components/TelemetrySelector'
import TelemetryChart from './components/TelemetryChart'
import TrackMap from './components/TrackMap'
import DriverTrends from './components/DriverTrends'
import TeamTrends from './components/TeamTrends'
import telemetryIndex from './data/telemetry/index.json'
import CircuitSelector from './components/CircuitSelector'
import TrackHistory from './components/TrackHistory'
import { formatLapTime } from './utils/formatTime'
import { getCached, setCached, hasCached } from './utils/cache'

const COLORS = ['#ef4444', '#3b82f6', '#22c55e', '#eab308', '#a855f7', '#ec4899', '#14b8a6', '#f97316']

function timeToSeconds(timeStr) {
  const [minutes, seconds] = timeStr.split(':')
  return parseFloat(minutes) * 60 + parseFloat(seconds)
}

function App() {
  const [season, setSeason] = useState('2024')
  const [driverStandings, setDriverStandings] = useState([])
  const [constructorStandings, setConstructorStandings] = useState([])
  const [view, setView] = useState('driver')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [selectedRace, setSelectedRace] = useState('1')
  const [raceResults, setRaceResults] = useState([])

  const [driver1, setDriver1] = useState('')
  const [driver2, setDriver2] = useState('')
  const [lapData, setLapData] = useState([])
  const [compareLoading, setCompareLoading] = useState(false)

  const [pointsProgression, setPointsProgression] = useState([])
  const [progressionDrivers, setProgressionDrivers] = useState([])
  const [progressionLoading, setProgressionLoading] = useState(false)

  const [paceData, setPaceData] = useState([])
  const [paceLoading, setPaceLoading] = useState(false)

  const [pitStopData, setPitStopData] = useState([])
  const [pitStopLoading, setPitStopLoading] = useState(false)

  const [selectedLap, setSelectedLap] = useState(telemetryIndex[0]?.file || '')
  const [telemetryData, setTelemetryData] = useState([])

  const [selectedCircuit, setSelectedCircuit] = useState('')

  // Standings (driver + constructor) — cached per season
  useEffect(() => {
    const cacheKey = `standings-${season}`

    if (hasCached(cacheKey)) {
      const { drivers, constructors } = getCached(cacheKey)
      setDriverStandings(drivers)
      setConstructorStandings(constructors)
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    Promise.all([
      fetch(`https://api.jolpi.ca/ergast/f1/${season}/driverStandings.json`),
      fetch(`https://api.jolpi.ca/ergast/f1/${season}/constructorStandings.json`),
    ])
      .then(async ([driverRes, constructorRes]) => {
        if (!driverRes.ok || !constructorRes.ok) throw new Error('Failed to fetch standings')
        const driverData = await driverRes.json()
        const constructorData = await constructorRes.json()
        return [driverData, constructorData]
      })
      .then(([driverData, constructorData]) => {
        const drivers =
          driverData.MRData.StandingsTable.StandingsLists[0]?.DriverStandings || []
        const constructors =
          constructorData.MRData.StandingsTable.StandingsLists[0]?.ConstructorStandings || []
        setDriverStandings(drivers)
        setConstructorStandings(constructors)
        setCached(cacheKey, { drivers, constructors })
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [season])

  // Race results — cached per season + race
  useEffect(() => {
    const cacheKey = `results-${season}-${selectedRace}`

    if (hasCached(cacheKey)) {
      setRaceResults(getCached(cacheKey))
      return
    }

    fetch(`https://api.jolpi.ca/ergast/f1/${season}/${selectedRace}/results.json`)
      .then((res) => res.json())
      .then((data) => {
        const results = data.MRData.RaceTable.Races[0]?.Results || []
        setRaceResults(results)
        setCached(cacheKey, results)
      })
  }, [season, selectedRace])

  // Default driver picks for comparison
  useEffect(() => {
    if (raceResults.length >= 2) {
      setDriver1(raceResults[0].Driver.driverId)
      setDriver2(raceResults[1].Driver.driverId)
    }
  }, [raceResults])

  // Lap comparison data — cached per season + race + driver pair
  useEffect(() => {
    if (view !== 'compare' || !driver1 || !driver2) return

    const cacheKey = `laps-${season}-${selectedRace}-${driver1}-${driver2}`

    if (hasCached(cacheKey)) {
      setLapData(getCached(cacheKey))
      setCompareLoading(false)
      return
    }

    setCompareLoading(true)

    Promise.all([
      fetch(`https://api.jolpi.ca/ergast/f1/${season}/${selectedRace}/drivers/${driver1}/laps.json?limit=100`),
      fetch(`https://api.jolpi.ca/ergast/f1/${season}/${selectedRace}/drivers/${driver2}/laps.json?limit=100`),
    ])
      .then(async ([res1, res2]) => {
        const data1 = await res1.json()
        const data2 = await res2.json()
        return [data1, data2]
      })
      .then(([data1, data2]) => {
        const laps1 = data1.MRData.RaceTable.Races[0]?.Laps || []
        const laps2 = data2.MRData.RaceTable.Races[0]?.Laps || []

        const maxLaps = Math.max(laps1.length, laps2.length)
        const merged = []

        for (let i = 0; i < maxLaps; i++) {
          merged.push({
            lap: i + 1,
            driver1Time: laps1[i] ? timeToSeconds(laps1[i].Timings[0].time) : null,
            driver2Time: laps2[i] ? timeToSeconds(laps2[i].Timings[0].time) : null,
          })
        }

        setLapData(merged)
        setCached(cacheKey, merged)
        setCompareLoading(false)
      })
  }, [view, season, selectedRace, driver1, driver2])

  // Points progression — cached per season
  useEffect(() => {
    if (view !== 'progression') return

    const cacheKey = `progression-${season}`

    if (hasCached(cacheKey)) {
      const { chartData, topDrivers } = getCached(cacheKey)
      setPointsProgression(chartData)
      setProgressionDrivers(topDrivers)
      setProgressionLoading(false)
      return
    }

    setProgressionLoading(true)

    fetch(`https://api.jolpi.ca/ergast/f1/${season}.json`)
      .then((res) => res.json())
      .then((data) => {
        const totalRounds = data.MRData.RaceTable.Races.length
        const roundNumbers = Array.from({ length: totalRounds }, (_, i) => i + 1)

        Promise.all(
          roundNumbers.map((r) =>
            fetch(`https://api.jolpi.ca/ergast/f1/${season}/${r}/driverStandings.json`).then((res) =>
              res.json()
            )
          )
        ).then((allRoundsData) => {
          const lastStandings =
            allRoundsData[allRoundsData.length - 1].MRData.StandingsTable.StandingsLists[0]
              ?.DriverStandings || []

          const topDrivers = lastStandings.slice(0, 8).map((d, i) => ({
            id: d.Driver.driverId,
            name: d.Driver.familyName,
            color: COLORS[i % COLORS.length],
          }))

          const chartData = allRoundsData.map((roundData, idx) => {
            const standings =
              roundData.MRData.StandingsTable.StandingsLists[0]?.DriverStandings || []
            const entry = { round: idx + 1 }
            topDrivers.forEach((driver) => {
              const found = standings.find((s) => s.Driver.driverId === driver.id)
              entry[driver.id] = found ? parseInt(found.points) : 0
            })
            return entry
          })

          setProgressionDrivers(topDrivers)
          setPointsProgression(chartData)
          setCached(cacheKey, { chartData, topDrivers })
          setProgressionLoading(false)
        })
      })
  }, [view, season])

  // Qualifying vs race pace — cached per season + race
  useEffect(() => {
    if (view !== 'pace') return

    const cacheKey = `pace-${season}-${selectedRace}`

    if (hasCached(cacheKey)) {
      setPaceData(getCached(cacheKey))
      setPaceLoading(false)
      return
    }

    setPaceLoading(true)

    Promise.all([
      fetch(`https://api.jolpi.ca/ergast/f1/${season}/${selectedRace}/qualifying.json`).then((r) =>
        r.json()
      ),
      fetch(`https://api.jolpi.ca/ergast/f1/${season}/${selectedRace}/laps.json?limit=2000`).then((r) =>
        r.json()
      ),
    ]).then(([qualiData, lapsData]) => {
      const qualiResults = qualiData.MRData.RaceTable.Races[0]?.QualifyingResults || []
      const laps = lapsData.MRData.RaceTable.Races[0]?.Laps || []

      const qualiMap = {}
      qualiResults.forEach((q) => {
        const times = [q.Q1, q.Q2, q.Q3].filter(Boolean).map(timeToSeconds)
        if (times.length > 0) {
          qualiMap[q.Driver.driverId] = Math.min(...times)
        }
      })

      const lapTimesMap = {}
      laps.forEach((lap) => {
        lap.Timings.forEach((t) => {
          if (!lapTimesMap[t.driverId]) lapTimesMap[t.driverId] = []
          lapTimesMap[t.driverId].push(timeToSeconds(t.time))
        })
      })

      const combined = Object.keys(qualiMap).map((driverId) => {
        const driverInfo = qualiResults.find((q) => q.Driver.driverId === driverId)
        const lapTimes = lapTimesMap[driverId] || []
        const avgRacePace =
          lapTimes.length > 0 ? lapTimes.reduce((a, b) => a + b, 0) / lapTimes.length : null

        return {
          driver: driverInfo.Driver.code || driverInfo.Driver.familyName,
          quali: parseFloat(qualiMap[driverId].toFixed(2)),
          racePace: avgRacePace ? parseFloat(avgRacePace.toFixed(2)) : null,
        }
      })

      setPaceData(combined)
      setCached(cacheKey, combined)
      setPaceLoading(false)
    })
  }, [view, season, selectedRace])

  // Pit stops — cached per season + race
  useEffect(() => {
    if (view !== 'pitstops') return

    const cacheKey = `pitstops-${season}-${selectedRace}`

    if (hasCached(cacheKey)) {
      setPitStopData(getCached(cacheKey))
      setPitStopLoading(false)
      return
    }

    setPitStopLoading(true)

    fetch(`https://api.jolpi.ca/ergast/f1/${season}/${selectedRace}/pitstops.json?limit=100`)
      .then((res) => res.json())
      .then((data) => {
        const stops = data.MRData.RaceTable.Races[0]?.PitStops || []
        const grouped = {}
        stops.forEach((stop) => {
          const id = stop.driverId
          if (!grouped[id]) grouped[id] = { driverId: id, count: 0, totalTime: 0 }
          grouped[id].count += 1
          grouped[id].totalTime += parseFloat(stop.duration || 0)
        })
        const chartData = Object.values(grouped).map((g) => ({
          ...g,
          totalTime: parseFloat(g.totalTime.toFixed(2)),
        }))
        setPitStopData(chartData)
        setCached(cacheKey, chartData)
        setPitStopLoading(false)
      })
  }, [view, season, selectedRace])

  // Telemetry (local JSON, not an API call — already fast, no caching needed)
  useEffect(() => {
    if (view !== 'telemetry' || !selectedLap) return

    import(`./data/telemetry/${selectedLap}`).then((module) => {
      const raw = module.default

      const converted = raw.map((point, i) => {
        let decelIntensity = 0

        if (point.brake && i > 0) {
          const prev = raw[i - 1]
          const speedDrop = prev.speed - point.speed
          const timeDelta = point.time - prev.time
          if (timeDelta > 0) {
            decelIntensity = Math.max(0, speedDrop / timeDelta)
          }
        }

        return {
          ...point,
          brake: point.brake ? 1 : 0,
          brakeIntensity: decelIntensity,
        }
      })

      const maxDecel = Math.max(...converted.map((p) => p.brakeIntensity), 1)
      const normalized = converted.map((p) => ({
        ...p,
        brakeIntensity: Math.round((p.brakeIntensity / maxDecel) * 100),
      }))

      setTelemetryData(normalized)
    })
  }, [view, selectedLap])

  const needsRaceSelector = ['results', 'compare', 'pace', 'pitstops'].includes(view)

  return (
    <div className="min-h-screen bg-black flex">
      <Sidebar view={view} onChange={setView} />

      <div className="flex-1 min-w-0">
        <MobileNav view={view} onChange={setView} />

        <div className="border-b border-white/10 bg-neutral-950/50 px-4 md:px-8 py-4">
          <SeasonSelector season={season} onChange={setSeason} />
        </div>

        <div className="px-4 md:px-8 py-8">
          {needsRaceSelector && (
            <RaceSelector season={season} selectedRace={selectedRace} onChange={setSelectedRace} />
          )}

          {loading && !needsRaceSelector && view !== 'progression' && (
            <p className="text-white text-center mt-8">Loading...</p>
          )}
          {error && (view === 'driver' || view === 'constructor') && (
            <p className="text-white text-center mt-8">Error: {error}</p>
          )}

          {!loading && !error && view === 'driver' && (
            <StandingsTable standings={driverStandings} type="driver" />
          )}
          {!loading && !error && view === 'constructor' && (
            <StandingsTable standings={constructorStandings} type="constructor" />
          )}

          {view === 'results' && <RaceResults results={raceResults} />}

          {view === 'compare' && (
            <>
              <DriverPicker
                drivers={raceResults}
                driver1={driver1}
                driver2={driver2}
                onChange1={setDriver1}
                onChange2={setDriver2}
              />
              {compareLoading && <p className="text-white text-center mt-8">Loading lap data...</p>}
              {!compareLoading && (
                <LapTimeChart
                  data={lapData}
                  name1={raceResults.find((r) => r.Driver.driverId === driver1)?.Driver.familyName || 'Driver 1'}
                  name2={raceResults.find((r) => r.Driver.driverId === driver2)?.Driver.familyName || 'Driver 2'}
                />
              )}
            </>
          )}

          {view === 'progression' && (
            <>
              {progressionLoading && <p className="text-white text-center mt-8">Loading season progression...</p>}
              {!progressionLoading && (
                <PointsProgressionChart data={pointsProgression} drivers={progressionDrivers} />
              )}
            </>
          )}

          {view === 'pace' && (
            <>
              {paceLoading && <p className="text-white text-center mt-8">Loading pace data...</p>}
              {!paceLoading && <PaceComparison data={paceData} />}
            </>
          )}

          {view === 'pitstops' && (
            <>
              {pitStopLoading && <p className="text-white text-center mt-8">Loading pit stop data...</p>}
              {!pitStopLoading && <PitStopChart data={pitStopData} raceResults={raceResults} />}
            </>
          )}

          {view === 'telemetry' && (
            <>
              <TelemetrySelector laps={telemetryIndex} selectedFile={selectedLap} onChange={setSelectedLap} />
              <TrackMap data={telemetryData} />
              <TelemetryChart data={telemetryData} />
            </>
          )}

          {view === 'trends' && <DriverTrends />}
          {view === 'teamtrends' && <TeamTrends />}

          {view === 'trackhistory' && (
            <>
              <CircuitSelector selectedCircuit={selectedCircuit} onChange={setSelectedCircuit} />
              <TrackHistory circuitId={selectedCircuit} />
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default App