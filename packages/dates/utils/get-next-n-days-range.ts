export const getNextNDaysRange = (amountOfDays: number) => {
  const from = new Date()
  from.setHours(0, 0, 0, 0)

  const until = new Date(from)
  until.setDate(until.getDate() + amountOfDays)
  until.setHours(23, 59, 59, 999)

  return {
    from: from.toISOString(),
    until: until.toISOString(),
  }
}
