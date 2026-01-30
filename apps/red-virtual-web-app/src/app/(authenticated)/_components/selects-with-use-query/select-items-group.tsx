'use client'

import { Check, ChevronDown, ChevronUp, Loader2 } from 'lucide-react'
import * as React from 'react'
import { useState } from 'react'

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  Button,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from 'ui'
import { cn } from 'ui/lib/utils'

import { useGetItemsGroupsListFetcher } from '../../_fetchers/use-get-items-groups-list.fetcher'

export interface SelectWithSearchOption {
  value: string
  label: string
}

interface SelectWithSearchProps {
  value?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  searchPlaceholder?: string
  emptyText?: string
  disabled?: boolean
  className?: string
  buttonIconClassName?: string
}

export const SelectItemsGroups = React.forwardRef<HTMLButtonElement, SelectWithSearchProps>(
  (
    {
      value,
      onValueChange,
      placeholder = 'Seleccionar...',
      searchPlaceholder = 'Buscar...',
      emptyText = 'No se encontraron resultados',
      disabled = false,
      className = '',
      buttonIconClassName,
    },
    ref,
  ) => {
    const [open, setOpen] = useState(false)
    const [searchValue, setSearchValue] = useState('')

    const searchParams = new URLSearchParams({
      search: searchValue,
    })

    const { data: itemsGroups, isLoading } = useGetItemsGroupsListFetcher(searchParams, searchValue)

    const options = React.useMemo<SelectWithSearchOption[]>(() => {
      if (!itemsGroups?.itemsGroups) return []

      return itemsGroups?.itemsGroups.map((sku) => ({
        value: sku.id,
        label: sku.name,
      }))
    }, [itemsGroups])

    const selectedOption = options.find((option) => option.value === value)

    const handleSelect = (optionValue: string) => {
      onValueChange?.(optionValue)
      setOpen(false)
      setSearchValue('')
    }

    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            ref={ref}
            variant="outline"
            className={cn(
              'w-full font-normal flex items-center justify-between',
              !selectedOption && 'text-muted-foreground',
              className,
            )}
            disabled={disabled}
          >
            <div className="flex flex-1 items-center justify-between">
              <span className="truncate text-left text-sm">
                {selectedOption ? selectedOption.label : placeholder}
              </span>
              {open ? (
                <ChevronUp
                  className={cn('size-4 shrink-0 opacity-50 absolute', buttonIconClassName)}
                />
              ) : (
                <ChevronDown
                  className={cn('size-4 shrink-0 opacity-50 absolute', buttonIconClassName)}
                />
              )}
            </div>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full p-0" align="start" onWheel={(e) => e.stopPropagation()}>
          <Command shouldFilter={false}>
            <CommandInput
              placeholder={searchPlaceholder}
              value={searchValue}
              onValueChange={setSearchValue}
            />
            <CommandList className="max-h-96 overflow-y-auto" onWheel={(e) => e.stopPropagation()}>
              <CommandEmpty>{emptyText}</CommandEmpty>
              <CommandGroup>
                {isLoading ? (
                  <div className="flex justify-center py-10">
                    <Loader2 className="size-6 animate-spin text-muted-foreground" />
                  </div>
                ) : (
                  options.map((option) => (
                    <CommandItem
                      key={option.value}
                      value={option.value}
                      onSelect={() => handleSelect(option.value)}
                      className="flex items-center gap-2"
                    >
                      {value === option.value && <Check className="size-4" />}
                      <span>{option.label}</span>
                    </CommandItem>
                  ))
                )}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    )
  },
)

SelectItemsGroups.displayName = 'SelectItemsGroups'
