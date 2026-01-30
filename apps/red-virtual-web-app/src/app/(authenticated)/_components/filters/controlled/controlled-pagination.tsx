'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { FC } from 'react'

import { Button, P, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from 'ui'
import { cn } from 'ui/lib/utils'

export interface ControlledPaginationProps {
  currentPage: number
  totalCount: number
  pageSize: number
  page?: number
  setPage: React.Dispatch<React.SetStateAction<number>>
  setPageSize?: React.Dispatch<React.SetStateAction<number>>
  showPageSizeSelector?: boolean
}

const ControlledPagination: FC<ControlledPaginationProps> = ({
  currentPage,
  totalCount,
  pageSize,
  setPage,
  setPageSize,
  showPageSizeSelector = false,
}) => {
  const totalPages = Math.ceil(totalCount / Math.max(pageSize, 1)) || 1
  const pageSizeOptions = [5, 10, 20, 50]

  const updatePage = (page: number) => {
    setPage(page)
  }

  const updatePageSize = (size: number) => {
    if (setPageSize) {
      setPageSize(size)
      setPage(1)
    }
  }

  return (
    <div className="flex flex-row items-center justify-end gap-4">
      <div className="flex flex-row justify-end gap-2">
        <Button
          variant="link"
          className="size-8"
          onClick={() => updatePage(currentPage - 1)}
          disabled={currentPage <= 1}
        >
          <ChevronLeft className="size-4" />
        </Button>

        {Array.from({ length: totalPages }, (_, i) => {
          const isCurrent = i + 1 === currentPage
          const shouldRender = i === 0 || i === totalPages - 1 || Math.abs(i + 1 - currentPage) <= 1

          return shouldRender ? (
            <Button
              key={i}
              variant={isCurrent ? 'secondary' : 'ghost'}
              className={cn('size-9 p-0 rounded-full text-xs', {
                'bg-secondary text-white hover:bg-primary': isCurrent,
              })}
              onClick={() => updatePage(i + 1)}
            >
              {i + 1}
            </Button>
          ) : i === currentPage - 3 || i === currentPage + 1 ? (
            <P key={i} className="px-1 text-muted-foreground">
              ...
            </P>
          ) : null
        })}

        <Button
          variant="link"
          className="size-8"
          onClick={() => updatePage(currentPage + 1)}
          disabled={currentPage >= totalPages}
        >
          <ChevronRight className="size-4" />
        </Button>
      </div>

      {showPageSizeSelector && setPageSize && (
        <div className="flex flex-row items-center gap-2">
          <Select
            value={pageSize.toString()}
            onValueChange={(value) => updatePageSize(Number(value))}
          >
            <SelectTrigger className="h-8">
              <SelectValue placeholder={pageSize} />
            </SelectTrigger>
            <SelectContent side="top">
              {pageSizeOptions.map((size) => (
                <SelectItem key={size} value={size.toString()}>
                  {size + ' / página'}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}
    </div>
  )
}

export default ControlledPagination
