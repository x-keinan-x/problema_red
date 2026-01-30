'use client'

import { ChevronUp, ChevronDown, ChevronsUpDown, Loader2 } from 'lucide-react'
import { FC } from 'react'

import { useFilters } from '../../hooks/use-filters'

interface SortingButtonProps {
  sortBy: string
  children?: React.ReactNode
}

export const SortingButton: FC<SortingButtonProps> = ({ sortBy, children }: SortingButtonProps) => {
  const { setFilters, getFilter, isPending } = useFilters()
  const currentSort = getFilter('sortBy')
  const currentDirection = getFilter('sortDirection')

  const handleClick = () => {
    if (currentSort !== sortBy) {
      setFilters({ sortBy, sortDirection: 'asc' })
    } else if (currentDirection === 'asc') {
      setFilters({ sortBy, sortDirection: 'desc' })
    } else {
      setFilters({ sortBy: undefined, sortDirection: undefined })
    }
  }

  return (
    <button
      type="button"
      className="flex w-full items-center gap-2 whitespace-nowrap"
      onClick={handleClick}
      disabled={isPending}
    >
      {isPending ? (
        <Loader2 className="size-4 animate-spin text-muted-foreground" />
      ) : currentSort === sortBy && currentDirection === 'asc' ? (
        <ChevronUp className="size-4 text-muted-foreground" />
      ) : currentSort === sortBy && currentDirection === 'desc' ? (
        <ChevronDown className="size-4 text-muted-foreground" />
      ) : (
        <ChevronsUpDown className="size-4 text-muted-foreground" />
      )}
      {children}
    </button>
  )
}
