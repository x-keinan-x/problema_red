'use client'

import { PlusCircle, CircleCheck, Check, X } from 'lucide-react'
import * as React from 'react'
import { useState, useMemo } from 'react'

import {
  Button,
  useFilters,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from 'ui'

export interface DropDownFilterProps {
  title: string
  dropDownValues: { id: string; value: string }[]
  filterName: string
  singleSelect?: boolean
  searchPlaceholder?: string
  emptyText?: string
  disabled?: boolean
  searchBar?: boolean
}

export function DropDownFilter({
  title,
  dropDownValues,
  filterName,
  singleSelect = false,
  searchPlaceholder = 'Buscar...',
  emptyText = 'No se encontraron resultados',
  disabled = false,
  searchBar = false,
}: DropDownFilterProps) {
  const { setFilters, getFilter } = useFilters()
  const filter = getFilter(filterName)
  const [filterParams, setFilterParams] = useState<string[]>(filter ? filter.split(',') : [])
  const [open, setOpen] = useState(false)
  const [searchValue, setSearchValue] = useState('')

  const isFilterApplied = singleSelect
    ? filterParams.length > 0
    : dropDownValues.some((value) => filterParams.includes(value.id))

  const filteredValues = useMemo(() => {
    if (!searchBar || searchValue.trim() === '') return dropDownValues
    const term = searchValue.toLowerCase()

    return dropDownValues.filter((opt) => opt.value.toLowerCase().includes(term))
  }, [dropDownValues, searchValue, searchBar])

  const handleSelect = React.useCallback(
    (id: string) => {
      let updated: string[]

      if (singleSelect) {
        updated = filterParams.includes(id) ? [] : [id]
        setOpen(false)
      } else {
        updated = filterParams.includes(id)
          ? filterParams.filter((f) => f !== id)
          : [...filterParams, id]
      }

      setFilterParams(updated)
      setFilters({ [filterName]: updated.length ? updated.join(',') : undefined })
    },
    [filterParams, filterName, setFilters, singleSelect],
  )

  const clearFilters = () => {
    setFilterParams([])
    setFilters({ [filterName]: undefined })
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="text-sm"
          icon={isFilterApplied ? <CircleCheck size={16} /> : <PlusCircle size={16} />}
          disabled={disabled}
        >
          {title}
          {isFilterApplied && (
            <X
              onPointerDown={(e) => {
                e.preventDefault()
                e.stopPropagation()
                clearFilters()
              }}
              className="ml-1 size-4 cursor-pointer stroke-muted-foreground hover:stroke-destructive"
            />
          )}
        </Button>
      </PopoverTrigger>

      <PopoverContent align="start" className="w-56 p-0">
        <Command>
          {searchBar && (
            <CommandInput
              placeholder={searchPlaceholder}
              value={searchValue}
              onValueChange={setSearchValue}
            />
          )}
          <CommandList className="max-h-96 overflow-y-auto">
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandGroup>
              {filteredValues.map((item) => (
                <CommandItem
                  key={item.id}
                  value={item.value}
                  onSelect={() => handleSelect(item.id)}
                  className="flex items-center gap-2"
                >
                  {filterParams.includes(item.id) && <Check className="size-4 text-primary" />}
                  <span>{item.value}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
