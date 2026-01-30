import { PlusCircle, CircleCheck, Check, X } from 'lucide-react'
import React, { useMemo, useState } from 'react'

import {
  Button,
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

import { DropDownFilterProps } from '../dropdown-filter'

interface ControlledDropDownFilterProps extends Omit<DropDownFilterProps, 'filterName'> {
  setFilterState?: React.Dispatch<React.SetStateAction<string>>
  onChange?: (values: string[]) => void
  selectedValues?: string[]
}

export function ControlledDropDownFilter({
  title,
  dropDownValues,
  setFilterState,
  onChange,
  selectedValues = [],
  singleSelect = false,
  searchPlaceholder = 'Buscar...',
  emptyText = 'No se encontraron resultados',
  disabled = false,
  searchBar = false,
}: ControlledDropDownFilterProps) {
  const [open, setOpen] = useState(false)
  const [searchValue, setSearchValue] = useState<string>('')
  const [filterParams, setFilterParams] = useState<string[]>(selectedValues)

  React.useEffect(() => {
    setFilterParams(selectedValues)
  }, [selectedValues])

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
          ? filterParams.filter((f) => f !== id) // remove id from filterParams
          : [...filterParams, id] // add id to filterParams
      }

      setFilterParams(updated)
      if (onChange) {
        onChange(updated)
      } else if (setFilterState) {
        setFilterState(updated.join(','))
      }
    },
    [filterParams, setFilterState, singleSelect, onChange],
  )

  const clearFilters = () => {
    const emptyArray: string[] = []
    setSearchValue('')
    setFilterParams(emptyArray)
    setOpen(false)
    if (onChange) {
      onChange(emptyArray)
    } else if (setFilterState) {
      setFilterState('')
    }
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
