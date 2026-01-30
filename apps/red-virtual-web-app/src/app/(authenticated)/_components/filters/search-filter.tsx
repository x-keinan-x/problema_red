'use client'

import { Search } from 'lucide-react'
import { useState } from 'react'

import { Input, useFilters } from 'ui'
import { cn } from 'ui/lib/utils'

interface SearchBarProps {
  defaultValue?: string
  placeholder?: string
  className?: string
}

export function SearchBar({ placeholder, className }: SearchBarProps) {
  const { setFilters, getFilter } = useFilters()
  const [searchValue, setSearchValue] = useState(getFilter('searchTerm') ?? '')

  const handleSearch = (value: string) => {
    if (value && value != '') {
      setFilters({ searchTerm: value, page: '1' })
    } else {
      setFilters({ searchTerm: undefined, page: '1' })
    }
  }

  const handleClear = () => {
    setFilters({ searchTerm: undefined, page: '1' })
    setSearchValue('')
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch(searchValue)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/,/g, '')
    setSearchValue(value)
  }

  return (
    <Input
      placeholder={placeholder || 'Buscar...'}
      value={searchValue}
      onChange={handleInputChange}
      className={cn('border-border text-base w-full', className)}
      onKeyDown={handleKeyDown}
      onClear={handleClear}
      icon={<Search size={20} />}
    />
  )
}
