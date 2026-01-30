'use client'

import { X } from 'lucide-react'

import { useFilters } from '../hooks/use-filters'
import { Button } from './button'

interface ClearFiltersButtonProps {
  text?: string
}

export const ClearFiltersButton = ({ text = 'Limpiar filtros' }: ClearFiltersButtonProps) => {
  const { hasActiveFilters, clearFilters } = useFilters()

  if (!hasActiveFilters()) return null

  return (
    <Button
      icon={<X className="size-4" />}
      variant="ghost"
      className="text-xs text-red-500"
      onClick={() => clearFilters()}
    >
      {text}
    </Button>
  )
}
