'use client'

import { Table } from '@tanstack/react-table'
import { PlusCircle, X } from 'lucide-react'
import { useEffect, useState } from 'react'

import { cn } from 'ui/lib/utils'

import { Badge } from '../badge'
import { Button } from '../button'
import { Checkbox } from '../checkbox'
import { Input } from '../input'
import { Popover, PopoverContent, PopoverTrigger } from '../popover'
import { Separator } from '../separator'
import { H3, Label } from '../typography'

enum SearchInputType {
  TEXT = 'TEXT',
  SELECT = 'SELECT',
}

export interface SearchInputProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  table: Table<any>
  type: string
  filters?: {
    value: string
    label: string
  }[]
  buttonPlaceholder?: string
  inputPlaceholder?: string
  valueToSearch: string
  className?: string
}

export const SearchInput = ({
  table,
  type,
  filters,
  buttonPlaceholder,
  inputPlaceholder,
  valueToSearch,
  className,
}: SearchInputProps) => {
  const [selectedFilters, setSelectedFilters] = useState<
    {
      value: string
      label: string
    }[]
  >([])

  const renderTextInput = () => (
    <Input
      key={`search-${valueToSearch}-filter`}
      placeholder={inputPlaceholder}
      value={(table.getColumn(valueToSearch)?.getFilterValue() as string) ?? ''}
      onChange={(event) => table.getColumn(valueToSearch)?.setFilterValue(event.target.value)}
      className={cn('w-60 bg-white', className)}
    />
  )

  const renderSelectInput = () => {
    return (
      <div className="flex flex-row gap-1 bg-white">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="dashed" icon={<PlusCircle className="size-4" />}>
              <div className="flex flex-row">
                <span className="mr-1 self-center">{buttonPlaceholder}</span>
                {selectedFilters.length > 0 && (
                  <div className="flex flex-wrap">
                    <Separator orientation="vertical" />
                    {selectedFilters.map((filter) => (
                      <Badge key={filter.value} className="mx-1" form="pill">
                        {filter.label}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-fit min-w-60 ">
            <div className="flex w-full flex-col gap-1">
              <H3>Filtrar por:</H3>
              <div className="flex max-h-60 w-full flex-col gap-1 overflow-y-scroll">
                {filters?.map((filter) => (
                  <div key={filter.value} className="flex flex-row items-center gap-1">
                    <Checkbox
                      id={`filter-${filter.value}`}
                      checked={selectedFilters.includes(filter)}
                      onCheckedChange={(checked) => {
                        return checked
                          ? setSelectedFilters([...selectedFilters, filter])
                          : setSelectedFilters(
                              selectedFilters.filter(
                                (selectedFilter) => selectedFilter.value !== filter.value,
                              ),
                            )
                      }}
                    />
                    <Label className="break-words">{filter.label}</Label>
                  </div>
                ))}
              </div>
              {selectedFilters.length > 0 && (
                <Button
                  variant="ghost"
                  onClick={() => setSelectedFilters([])}
                  icon={<X className="size-4" />}
                  className="w-full !justify-start"
                >
                  Limpiar
                </Button>
              )}
            </div>
          </PopoverContent>
        </Popover>
      </div>
    )
  }

  const onSelectedFiltersChange = () => {
    const filterValue = selectedFilters.map((filter) => filter.value).join(',')
    table.getColumn(valueToSearch)?.setFilterValue(filterValue)
  }

  useEffect(() => {
    onSelectedFiltersChange()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedFilters])

  return <>{type === SearchInputType.TEXT ? renderTextInput() : renderSelectInput()}</>
}
