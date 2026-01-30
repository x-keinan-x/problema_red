'use client'

import { Table } from '@tanstack/react-table'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { cn } from 'ui/lib/utils'

import { Button } from '../button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../select'
import { P } from '../typography'

export interface PaginationProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  table: Table<any>
}

export const Pagination = ({ table }: PaginationProps) => {
  const pageSizeOptions = [5, 10, 20, 50]

  return (
    <div className="flex flex-row items-center justify-end gap-4">
      <div className="flex flex-row justify-end gap-2">
        <Button
          variant="link"
          className="size-8"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          <ChevronLeft className="size-4" />
        </Button>

        {Array.from({ length: table.getPageCount() }, (_, i) => {
          const isCurrent = i === table.getState().pagination.pageIndex
          const shouldRender =
            i === 0 ||
            i === table.getPageCount() - 1 ||
            Math.abs(i - table.getState().pagination.pageIndex) <= 1

          return shouldRender ? (
            <Button
              key={i}
              variant={isCurrent ? 'secondary' : 'ghost'}
              className={cn('size-9 p-0 rounded-full text-xs', {
                'bg-secondary text-white hover:bg-primary': isCurrent,
              })}
              onClick={() => table.setPageIndex(i)}
            >
              {i + 1}
            </Button>
          ) : i === table.getState().pagination.pageIndex - 2 ||
            i === table.getState().pagination.pageIndex + 2 ? (
            <P key={i} className="px-1 text-muted-foreground">
              ...
            </P>
          ) : null
        })}

        <Button
          variant="link"
          className="size-8"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          <ChevronRight className="size-4" />
        </Button>
      </div>
      <div className="flex flex-row items-center gap-2">
        <Select
          value={`${table.getState().pagination.pageSize}`}
          onValueChange={(value) => {
            table.setPageSize(Number(value))
          }}
        >
          <SelectTrigger className="h-8">
            <SelectValue placeholder={table.getState().pagination.pageSize} />
          </SelectTrigger>
          <SelectContent side="top">
            {pageSizeOptions.map((pageSize) => (
              <SelectItem key={pageSize} value={`${pageSize}`}>
                {pageSize + ' / página'}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
