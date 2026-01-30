'use client'

import { useEffect, useRef, useState } from 'react'

import { Input } from './input'
import { P } from './typography'

export interface TimeInputProps {
  value?: string
  onChange?: (value: string | undefined) => void
  onBlur?: () => void
  name?: string
}

export const TimeInput = ({ value = '', onChange }: TimeInputProps) => {
  const [hours, setHours] = useState(value?.split(':')[0] || '')
  const [minutes, setMinutes] = useState(value?.split(':')[1] || '')

  const minutesRef = useRef<HTMLInputElement>(null)
  const inputClassName = 'w-[54px] p-2 text-center text-base font-medium'

  useEffect(() => {
    if (value) {
      const [h, m] = value.split(':')
      setHours(h || '')
      setMinutes(m || '')
    } else {
      setHours('')
      setMinutes('')
    }
  }, [value])

  useEffect(() => {
    if (onChange) {
      if (hours === '' && minutes === '') {
        onChange(undefined)
      } else {
        const formatted = `${hours}:${minutes}`
        onChange(formatted)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hours, minutes])

  const clampValue = (val: string, max: number): string => {
    let clean = val.replace(/\D/g, '')
    if (clean.length > 2) clean = clean.slice(0, 2)

    const num = parseInt(clean || '', 10)
    if (isNaN(num)) return ''
    if (num > max) return max.toString()

    return clean
  }

  const handleHoursChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = clampValue(e.target.value, 23)
    setHours(val)

    if (val.length === 2) minutesRef.current?.focus()
  }

  const handleMinutesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = clampValue(e.target.value, 59)
    setMinutes(val)
  }

  const handleHoursBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const currentValue = e.target.value
    if (currentValue.length === 1) {
      const padded = currentValue.padStart(2, '0')
      setHours(padded)
      onChange?.(`${padded}:${minutes.padStart(2, '0') || '00'}`)
    }
  }

  const handleMinutesBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const currentValue = e.target.value
    if (currentValue.length === 1) {
      const padded = minutes.padStart(2, '0')
      setMinutes(padded)
      onChange?.(`${padded.padStart(2, '0') || '00'}:${padded}`)
    }
  }

  return (
    <div className="flex flex-row items-center gap-1">
      <Input
        className={inputClassName}
        value={hours}
        onChange={handleHoursChange}
        onBlur={handleHoursBlur}
        placeholder="HH"
        inputMode="numeric"
      />
      <P className="text-base font-medium">:</P>
      <Input
        ref={minutesRef}
        className={inputClassName}
        value={minutes}
        onChange={handleMinutesChange}
        onBlur={handleMinutesBlur}
        placeholder="MM"
        inputMode="numeric"
      />
    </div>
  )
}
