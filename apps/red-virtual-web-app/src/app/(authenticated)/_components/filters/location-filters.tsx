'use client'

import { Region, Commune } from 'domain-clean/enums'
import { getRegionOptions, getCommuneOptionsByRegion } from 'domain-clean/utils'
import { useState, useEffect } from 'react'
import { communeTranslation } from 'translations'

import { useFilters } from 'ui'

import { ControlledDropDownFilter } from './controlled/controlled-dropdown-filter'
import { DropDownFilter } from './dropdown-filter'

export interface LocationFiltersProps {
  className?: string
  controlled?: boolean
  selectedRegions?: Region[]
  selectedCommunes?: Commune[]
  onRegionsChange?: (regions: Region[]) => void
  onCommunesChange?: (communes: Commune[]) => void
}

export function LocationFilters({
  className,
  controlled = false,
  selectedRegions = [],
  selectedCommunes = [],
  onRegionsChange,
  onCommunesChange,
}: LocationFiltersProps) {
  const { getFilter } = useFilters()

  const [regionFilter, setRegionFilter] = useState<Region[]>([])
  const [communeFilter, setCommuneFilter] = useState<Commune[]>([])

  const currentRegionFilter = getFilter('region')
  const currentCommuneFilter = getFilter('commune')

  useEffect(() => {
    if (controlled) return
    setRegionFilter(currentRegionFilter ? (currentRegionFilter.split(',') as Region[]) : [])
  }, [controlled, currentRegionFilter])

  useEffect(() => {
    if (controlled) return
    setCommuneFilter(currentCommuneFilter ? (currentCommuneFilter.split(',') as Commune[]) : [])
  }, [controlled, currentCommuneFilter])

  const effectiveRegions = controlled ? selectedRegions : regionFilter
  const effectiveCommunes = controlled ? selectedCommunes : communeFilter

  const regionOptions = getRegionOptions()
  const transformedRegionOptions = regionOptions.map(({ value, label }) => ({
    id: value,
    value: label,
  }))

  const getCommuneOptions = (): { value: string; label: string }[] => {
    if (effectiveRegions.length === 0) {
      return []
    }

    const allCommunes = new Set<Commune>()
    effectiveRegions.forEach((region) => {
      const communes = getCommuneOptionsByRegion(region)
      communes.forEach((commune) => allCommunes.add(commune.value))
    })

    return Array.from(allCommunes)
      .map((commune) => ({
        value: commune,
        label: communeTranslation[commune],
      }))
      .sort((a, b) => a.label.localeCompare(b.label))
  }

  const communeOptions = getCommuneOptions()
  const transformedCommuneOptions = communeOptions.map(({ value, label }) => ({
    id: value,
    value: label,
  }))

  const handleRegionChange = (values: string[]) => {
    const parsed = values as Region[]
    if (controlled) {
      onRegionsChange?.(parsed)
    } else {
      setRegionFilter(parsed)
    }
  }

  const handleCommuneChange = (values: string[]) => {
    const parsed = values as Commune[]
    if (controlled) {
      onCommunesChange?.(parsed)
    } else {
      setCommuneFilter(parsed)
    }
  }

  return (
    <div className={`flex flex-row gap-2 ${className || ''}`}>
      {controlled ? (
        <>
          <ControlledDropDownFilter
            title="Región"
            dropDownValues={transformedRegionOptions}
            selectedValues={effectiveRegions}
            onChange={handleRegionChange}
            searchBar
          />
          <ControlledDropDownFilter
            title="Comuna"
            dropDownValues={transformedCommuneOptions}
            selectedValues={effectiveCommunes}
            onChange={handleCommuneChange}
            disabled={effectiveRegions.length === 0}
            searchBar
          />
        </>
      ) : (
        <>
          <DropDownFilter
            title="Región"
            dropDownValues={transformedRegionOptions}
            filterName="region"
            searchPlaceholder="Buscar región..."
            emptyText="No se encontraron regiones"
            searchBar
          />

          <DropDownFilter
            title="Comuna"
            dropDownValues={transformedCommuneOptions}
            filterName="commune"
            searchPlaceholder="Buscar comuna..."
            emptyText="No se encontraron comunas"
            disabled={effectiveRegions.length === 0}
            searchBar
          />
        </>
      )}
    </div>
  )
}
