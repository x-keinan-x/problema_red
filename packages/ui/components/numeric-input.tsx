'use client'

import { ChevronUp, ChevronDown } from 'lucide-react'
import React from 'react'
import {
  NumberFormatValues,
  NumericFormat,
  NumericFormatProps,
  SourceInfo,
} from 'react-number-format'

import { cn } from '../lib/utils'

interface NumericInputProps extends NumericFormatProps {
  step?: number
}

const NumericInput = React.forwardRef<HTMLInputElement, NumericInputProps>(
  ({ className, step = 1, value, onValueChange, ...props }, ref) => {
    const numericValue = typeof value === 'number' ? value : Number(value) || 0

    const triggerChange = (newValue: number) => {
      const values: NumberFormatValues = {
        floatValue: newValue,
        value: String(newValue),
        formattedValue: String(newValue),
      }
      onValueChange?.(values, {} as SourceInfo)
    }

    const handleIncrement = () => triggerChange(numericValue + step)
    const handleDecrement = () => triggerChange(numericValue - step)

    return (
      <div className="flex w-full items-center overflow-hidden rounded-md border border-input shadow-sm focus-within:ring-1 focus-within:ring-ring">
        <NumericFormat
          getInputRef={ref}
          allowNegative={false}
          isAllowed={props.isAllowed}
          onChange={props.onChange}
          onBlur={props.onBlur}
          defaultValue={props.defaultValue}
          value={value}
          onValueChange={onValueChange}
          className={cn(
            'flex-1 px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 border-0 rounded-none',
            className,
          )}
          suffix={props.suffix}
          placeholder={props.placeholder}
          thousandSeparator={props.thousandSeparator}
          decimalScale={props.decimalScale}
          decimalSeparator={props.decimalSeparator}
          fixedDecimalScale={props.fixedDecimalScale}
          prefix={props.prefix}
          disabled={props.disabled}
        />

        <div className="flex flex-col bg-white px-3">
          <button
            type="button"
            onClick={handleIncrement}
            className="text-gray-500 hover:text-black"
            disabled={props.disabled}
          >
            <ChevronUp size={14} />
          </button>
          <button
            type="button"
            onClick={handleDecrement}
            className="text-gray-500 hover:text-black"
            disabled={props.disabled}
          >
            <ChevronDown size={14} />
          </button>
        </div>
      </div>
    )
  },
)

NumericInput.displayName = 'NumericInput'

export { NumericInput }
