import { useState } from 'react'

import { DateFilter } from './date-filter'

export function DateRangeFilter() {
  const [from, setFrom] = useState<Date | undefined>()
  const [until, setUntil] = useState<Date | undefined>()

  return (
    <>
      <DateFilter
        filterName="from"
        subtitle="Desde"
        onChange={(date) => setFrom(date)}
        disabled={(date) => (until ? date > until : false)}
      />
      <DateFilter
        filterName="until"
        subtitle="Hasta"
        onChange={(date) => setUntil(date)}
        disabled={(date) => (from ? date < from : false)}
      />
    </>
  )
}
