const START_HOUR = 8
const INTERVAL_MINUTES = 30
const MINUTES_PER_HOUR = 60

export const getTimeOptions = () => {
  return Array.from({ length: 25 }, (_, i) => {
    const totalMinutes = START_HOUR * MINUTES_PER_HOUR + i * INTERVAL_MINUTES
    const hours = Math.floor(totalMinutes / MINUTES_PER_HOUR)
    const minutes = totalMinutes % MINUTES_PER_HOUR
    const time = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`
    
    return {
      value: time,
      label: time,
    }
  })
}
