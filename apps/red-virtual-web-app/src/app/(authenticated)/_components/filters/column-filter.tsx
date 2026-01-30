'use client'

import { ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'

import {
  Button,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
  useFilters,
} from 'ui'

interface ColumnFilter {
  columns: { id: string; value: string }[]
}

export function ColumnFilter({ columns }: ColumnFilter) {
  const { setFilters, getFilter } = useFilters()
  const hiddenCols = getFilter('hiddenCols')
  const [hiddenColumns, setHiddenColumns] = useState(hiddenCols ? hiddenCols.split(',') : [])
  const [open, setOpen] = useState(false)

  const toggleColumn = (colId: string, checked: boolean) => {
    let updated: string[]

    if (checked) {
      updated = hiddenColumns.filter((id) => id !== colId)
    } else {
      updated = [...hiddenColumns, colId]
    }

    setHiddenColumns(updated)
    setFilters({ hiddenCols: updated.length ? updated.join(',') : undefined })
  }

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="px-3 py-1.5 text-xs"
          icon={open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          iconPosition="right"
        >
          Columnas
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="bottom" align="end">
        {columns.map((col) => {
          const isHidden = hiddenColumns.includes(col.id)

          return (
            <DropdownMenuCheckboxItem
              key={col.id}
              checked={!isHidden}
              onCheckedChange={(checked) => toggleColumn(col.id, checked)}
            >
              {col.value}
            </DropdownMenuCheckboxItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
