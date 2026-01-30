import { format, parseISO } from 'date-fns'

import { DatePickerOrText, useFilters } from 'ui'

interface DateFilterProps {
  filterName: string
  subtitle: string
  onChange?: (date: Date | undefined) => void
  disabled?: boolean | ((date: Date) => boolean)
}

export function DateFilter({ filterName, subtitle, onChange, disabled }: DateFilterProps) {
  const { setFilters, getFilter } = useFilters()
  const filter = getFilter(filterName)

  const value = filter ? parseISO(filter) : undefined

  const handleChange = (date: Date | undefined) => {
    onChange?.(date)
    setFilters({
      [filterName]: date ? format(date, 'yyyy-MM-dd') : undefined,
    })
  }

  const handleOnDelete = () => {
    onChange?.(undefined)
    setFilters({
      [filterName]: undefined,
    })
  }

  return (
    <DatePickerOrText
      value={value}
      onDelete={handleOnDelete}
      onChange={handleChange}
      subtitle={subtitle}
      placeholder="dd-mm-aaaa"
      isEditable
      calendarDisabled={disabled}
    />
  )
}
