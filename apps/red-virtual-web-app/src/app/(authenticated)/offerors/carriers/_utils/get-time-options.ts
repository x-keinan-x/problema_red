export const timeOptions = Array.from({ length: 15 }, (_, i) => {
  const hour = i + 8
  const time = `${hour.toString().padStart(2, '0')}:00`
  
  return {
    id: time,
    value: time,
    label: time,
  }
})
