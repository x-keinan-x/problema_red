'use client'

import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react'
import { FC } from 'react'

import { Button, P, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from 'ui'
import { useFilters } from 'ui/hooks/use-filters'
import { cn } from 'ui/lib/utils'

interface CustomPaginationProps {
  currentPage: number
  totalCount: number
  pageSize: number
}

const CustomPagination: FC<CustomPaginationProps> = ({ currentPage, totalCount, pageSize }) => {
  const { setFilters, isPending } = useFilters()
  const totalPages = Math.ceil(totalCount / Math.max(pageSize, 1)) || 1
  const pageSizeOptions = [5, 10, 20, 50]

  const updatePage = (page: number) => {
    setFilters({ page: String(page) }, false)
  }

  const updatePageSize = (size: number) => {
    setFilters({ pageSize: String(size), page: '1' }, false)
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

      <div className="flex flex-row items-center gap-2">
        <Select
          value={pageSize.toString()}
          onValueChange={(value) => updatePageSize(Number(value))}
          disabled={isPending}
        >
          <SelectTrigger className="h-8">
            <SelectValue placeholder={pageSize} />
          </SelectTrigger>
          <SelectContent side="top">
            {pageSizeOptions.map((size) => (
              <SelectItem key={size} value={size.toString()}>
                {isPending ? (
                  <Loader2 className="size-4 animate-spin text-muted-foreground" />
                ) : (
                  `${size} / página`
                )}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}

export default CustomPagination
