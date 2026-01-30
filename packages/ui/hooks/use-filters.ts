'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useTransition } from 'react'

export const useFilters = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()

  const setFilters = (filters: Record<string, string | undefined>, resetPage: boolean = true) => {
    const params = new URLSearchParams(searchParams.toString())

    Object.entries(filters).forEach(([key, value]) => {
      if (value === undefined || value === '') {
        params.delete(key)
      } else {
        params.set(key, value)
      }
    })

    if (resetPage) {
      params.set('page', '1')
    }
    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`)
    })
  }

  const clearFilters = (resetPage: boolean = true) => {
    const params = new URLSearchParams()
    if (resetPage) {
      params.set('page', '1')
    }
    router.push(`${pathname}?${params.toString()}`)
  }

  const getFilter = (key: string): string | undefined => {
    return searchParams.get(key) ?? undefined
  }

  const hasActiveFilters = (): boolean => {
    return Array.from(searchParams.keys()).some((key) => key !== 'page' && key !== 'tab')
  }

  const getAllFilters = (): Record<string, unknown> => {
    const filters: Record<string, unknown> = {}
    searchParams.forEach((value, key) => {
      if (key !== 'page' && key !== 'pageSize' && key !== 'hiddenCols') {
        filters[key] = value.includes(',') ? value.split(',') : value
      }
    })

    return filters
  }

  return {
    isPending,
    setFilters,
    clearFilters,
    getFilter,
    hasActiveFilters,
    getAllFilters,
  }
}
