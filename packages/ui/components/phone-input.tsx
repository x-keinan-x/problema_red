'use client'

import * as React from 'react'

import { cn } from '../lib/utils'

export interface PhoneInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onValueChange?: (value: string) => void
}

const PhoneInput = React.forwardRef<HTMLInputElement, PhoneInputProps>(
  ({ className, onValueChange, onChange, value, ...props }, ref) => {
    const [displayValue, setDisplayValue] = React.useState('')

    React.useEffect(() => {
      if (value) {
        const stringValue = String(value)
        if (stringValue.startsWith('+56')) {
          setDisplayValue(stringValue.slice(3))
        } else {
          setDisplayValue(stringValue)
        }
      } else {
        setDisplayValue('')
      }
    }, [value])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const inputValue = e.target.value
      const digits = inputValue.replace(/\D/g, '').slice(0, 9)

      setDisplayValue(digits)

      const fullValue = digits ? `+56${digits}` : '+56'

      const syntheticEvent = {
        ...e,
        target: {
          ...e.target,
          value: fullValue,
        },
      }

      onChange?.(syntheticEvent as React.ChangeEvent<HTMLInputElement>)
      onValueChange?.(fullValue)
    }

    return (
      <div className="flex">
        <span className="inline-flex items-center rounded-l-md border border-r-0 border-gray-300 bg-gray-50 px-3 text-sm text-gray-500">
          +56
        </span>
        <input
          type="tel"
          className={cn(
            'bg-white flex w-full rounded-r-md border border-gray-300 px-3 py-2 text-sm font-normal',
            'transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium',
            'placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-1',
            'focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-40 disabled:bg-gray-100',
            'rounded-l-none border-l-0',
            className,
          )}
          placeholder="912345678"
          ref={ref}
          value={displayValue}
          onChange={handleChange}
          maxLength={9}
          {...props}
        />
      </div>
    )
  },
)

PhoneInput.displayName = 'PhoneInput'

export { PhoneInput }
