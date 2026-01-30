'use client'

import { Search } from 'lucide-react'
import { useState } from 'react'

import { Input } from 'ui'
import { cn } from 'ui/lib/utils'

interface ControlledSearchFilterProps {
  defaultValue?: string
  placeholder?: string
  className?: string
  searchState?: string
  setSearchState: React.Dispatch<React.SetStateAction<string>>
}

export function ControlledSearchFilter({
  placeholder,
  className,
  searchState,
  setSearchState,
}: ControlledSearchFilterProps) {
  const [searchValue, setSearchValue] = useState(searchState ?? '')

  const handleSearch = (value: string) => {
    setSearchState(value)
  }

  const handleClear = () => {
    setSearchState('')
    setSearchValue('')
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch(searchValue)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value)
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
