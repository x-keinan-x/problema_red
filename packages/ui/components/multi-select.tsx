'use client'

import { ChevronDown } from 'lucide-react'
import React from 'react'

import { cn } from 'ui/lib/utils'

import { Button } from './button'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
} from './dropdown'
import { P } from './typography'

export interface MultiSelectOption {
  id: string | number
  name: string
}

export interface MultiSelectProps<T extends MultiSelectOption> {
  options: T[]
  value: T[]
  onChange: (value: T[]) => void
  placeholder?: string
  className?: string
  disabled?: boolean
  getOptionLabel?: (option: T) => string
  getOptionValue?: (option: T) => string | number
  renderSelected?: (option: T) => React.ReactNode
  renderOption?: (option: T) => React.ReactNode
  sortOptions?: (a: T, b: T) => number
  buttonIconClassName?: string
}

export function MultiSelect<T extends MultiSelectOption>({
  options,
  value = [],
  onChange,
  placeholder = 'Seleccionar opciones',
  className = '',
  disabled = false,
  getOptionLabel = (option) => option.name,
  getOptionValue = (option) => option.id,
  renderSelected,
  renderOption,
  sortOptions = (a, b) => getOptionLabel(a).localeCompare(getOptionLabel(b)),
  buttonIconClassName,
}: MultiSelectProps<T>) {
  const handleCheckedChange = (checked: boolean, option: T) => {
    const current = Array.isArray(value) ? value : []

    if (checked) {
      const exists = current.some((item) => getOptionValue(item) === getOptionValue(option))
      const next = exists ? current : [...current, option]
      onChange([...next].sort(sortOptions))
    } else {
      onChange(current.filter((item) => getOptionValue(item) !== getOptionValue(option)))
    }
  }

  const handleRemove = (option: T) => {
    const current = Array.isArray(value) ? value : []
    onChange(current.filter((item) => getOptionValue(item) !== getOptionValue(option)))
  }

  const isSelected = (option: T) => {
    return value?.some((item) => getOptionValue(item) === getOptionValue(option)) || false
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className={`w-full flex-wrap justify-between gap-2 text-sm ${className}`}
          iconPosition="right"
          separate
          icon={
            <ChevronDown size={16} className={cn('text-muted-foreground', buttonIconClassName)} />
          }
          disabled={disabled}
        >
          <P className="text-sm text-muted-foreground">
            {value && value.length > 0 ? `${value.length} seleccionados` : placeholder}
          </P>
        </Button>
      </DropdownMenuTrigger>

      {value?.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {value.map((item) => (
            <span
              key={getOptionValue(item)}
              className="flex items-center gap-1 rounded-full bg-muted px-2 py-1 text-xs"
            >
              {renderSelected ? renderSelected(item) : getOptionLabel(item)}
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={(e) => {
                  e.stopPropagation()
                  handleRemove(item)
                }}
                disabled={disabled}
              >
                ✕
              </button>
            </span>
          ))}
        </div>
      )}

      <DropdownMenuContent className="max-h-64 w-full overflow-y-auto" side="bottom" align="start">
        {options.map((option) => {
          const selected = isSelected(option)

          return (
            <DropdownMenuCheckboxItem
              key={getOptionValue(option)}
              checked={selected}
              onCheckedChange={(checked) => handleCheckedChange(checked, option)}
              disabled={disabled}
            >
              {renderOption ? renderOption(option) : getOptionLabel(option)}
            </DropdownMenuCheckboxItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
