'use client'

import React, { useState, useEffect } from 'react'
import { formatIncompleteRut } from 'string'

import { Input } from 'ui'

export const RutInput = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & {
    onChange?: (value: string) => void
    value?: string
  }
>(({ onChange, value = '', ...props }, ref) => {
  const [displayValue, setDisplayValue] = useState(formatIncompleteRut(value))

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target
    const cursorPosition = input.selectionStart
    const inputValue = input.value
    const cleanValue = inputValue.replace(/[.-]/g, '')

    const formattedValue = formatIncompleteRut(cleanValue)

    setDisplayValue(formattedValue)

    if (cursorPosition !== null) {
      let newCursorPosition = cursorPosition
      if (formattedValue.length > inputValue.length) {
        const addedChars = formattedValue.length - inputValue.length
        newCursorPosition += addedChars
      }

      setTimeout(() => {
        input.setSelectionRange(newCursorPosition, newCursorPosition)
      }, 0)
    }

    onChange?.(cleanValue)
  }

  useEffect(() => {
    setDisplayValue(formatIncompleteRut(value))
  }, [value])

  return (
    <Input
      {...props}
      ref={ref}
      value={displayValue}
      onChange={handleChange}
      placeholder="12345678-9"
      maxLength={12}
    />
  )
})

RutInput.displayName = 'RutInput'
