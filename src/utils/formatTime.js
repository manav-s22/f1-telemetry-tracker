export function formatLapTime(totalSeconds) {
  if (totalSeconds == null) return ''
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = (totalSeconds % 60).toFixed(3)
  return `${minutes}:${seconds.padStart(6, '0')}`
}