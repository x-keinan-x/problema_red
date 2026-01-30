'use client'

import { ChevronDown } from 'lucide-react'
import * as React from 'react'
import { useState } from 'react'

import { cn } from '../lib/utils'
import { Button } from './button'
import { Chip } from './chip'
import { 
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from './command'
import { 
  Popover,
  PopoverContent,
  PopoverTrigger,
} from './popover'

export interface MultiSelectWithSearchOption {
  value: string
  label: string
}

interface MultiSelectWithSearchProps {
  options: MultiSelectWithSearchOption[]
  value?: string[]
  onValueChange?: (value: string[]) => void
  placeholder?: string
  searchPlaceholder?: string
  emptyText?: string
  disabled?: boolean
  className?: string
  maxSelections?: number
  allOptions?: MultiSelectWithSearchOption[]
}

export const MultiSelectWithSearch = React.forwardRef<
  HTMLButtonElement,
  MultiSelectWithSearchProps
>(({ 
  options, 
  value = [],
  onValueChange,
  placeholder = 'Seleccionar opciones...',
  searchPlaceholder = 'Buscar...',
  emptyText = 'No se encontraron resultados',
  disabled = false,
  className = '',
  maxSelections,
  allOptions = options
}, ref) => {
  const [open, setOpen] = useState(false)
  const [searchValue, setSearchValue] = useState('')

  const selectedOptions = allOptions.filter(option => value.includes(option.value))
  const availableOptions = options.filter(option => !value.includes(option.value))

  const filteredOptions = availableOptions.filter(option =>
    option.label.toLowerCase().includes(searchValue.toLowerCase())
  )

  const handleSelect = (optionValue: string) => {
    if (maxSelections && value.length >= maxSelections) {
      return
    }
    
    const newValue = [...value, optionValue]
    onValueChange?.(newValue)
    setSearchValue('')
  }

  const handleRemove = (optionValue: string) => {
    const newValue = value.filter(v => v !== optionValue)
    onValueChange?.(newValue)
  }

  const isMaxReached = maxSelections ? value.length >= maxSelections : false

  return (
    <div className="space-y-2">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            ref={ref}
            variant="outline"
            className={cn(
              'w-full justify-between text-left font-normal',
              value.length === 0 && 'text-muted-foreground',
              className
            )}
            disabled={disabled || isMaxReached}
          >
            <span className="flex-1 truncate text-left text-sm">
              {placeholder}
            </span>
            <ChevronDown className="size-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full p-0" align="start">
          <Command>
            <CommandInput
              placeholder={searchPlaceholder}
              value={searchValue}
              onValueChange={setSearchValue}
            />
            <CommandList className="max-h-96 overflow-y-auto">
              <CommandEmpty>{emptyText}</CommandEmpty>
              <CommandGroup>
                {filteredOptions.map((option) => (
                  <CommandItem
                    key={option.value}
                    value={option.value}
                    onSelect={() => handleSelect(option.value)}
                    className="flex items-center gap-2"
                  >
                    <span>{option.label}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {value.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {selectedOptions.map((option) => (
            <Chip
              key={option.value}
              variant="default"
              onDelete={() => handleRemove(option.value)}
            >
              {option.label}
            </Chip>
          ))}
        </div>
      )}
    </div>
  )
})

MultiSelectWithSearch.displayName = 'MultiSelectWithSearch'
