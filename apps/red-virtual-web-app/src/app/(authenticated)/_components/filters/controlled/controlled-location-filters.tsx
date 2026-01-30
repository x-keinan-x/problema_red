'use client'

import { Region, Commune } from 'domain-clean/enums'
import { getRegionOptions, getCommuneOptionsByRegion } from 'domain-clean/utils'
import { useState, useEffect, useMemo } from 'react'
import { communeTranslation } from 'translations'

import { LocationFiltersProps } from '../location-filters'
import { ControlledDropDownFilter } from './controlled-dropdown-filter'

interface ControlledLocationFiltersProps extends LocationFiltersProps {
  regionState?: string
  setRegionState: React.Dispatch<React.SetStateAction<string>>
  setCommuneState: React.Dispatch<React.SetStateAction<string>>
}

export function ControlledLocationFilters({
  className,
  regionState = '',
  setRegionState,
  setCommuneState,
}: ControlledLocationFiltersProps) {
  const [regionFilter, setRegionFilter] = useState<Region[]>([])

  useEffect(() => {
    if (regionState) {
      setRegionFilter(regionState.split(',') as Region[])
    } else {
      setRegionFilter([])
      setCommuneState('')
    }
  }, [regionState, setCommuneState])

  const transformedRegionOptions = useMemo(() => {
    return getRegionOptions().map(({ value, label }) => ({
      id: value,
      value: label,
    }))
  }, [])

  const getCommuneOptions = (): { value: string; label: string }[] => {
    if (regionFilter.length === 0) {
      return []
    }

    const allCommunes = new Set<Commune>()
    regionFilter.forEach((region) => {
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

  return (
    <div className={`flex flex-row gap-2 ${className || ''}`}>
      <ControlledDropDownFilter
        title="Región"
        dropDownValues={transformedRegionOptions}
        setFilterState={setRegionState}
        searchPlaceholder="Buscar región..."
        emptyText="No se encontraron regiones"
        searchBar
      />

      <ControlledDropDownFilter
        title="Comuna"
        dropDownValues={transformedCommuneOptions}
        setFilterState={setCommuneState}
        searchPlaceholder="Buscar comuna..."
        emptyText="No se encontraron comunas"
        disabled={regionFilter.length === 0}
        searchBar
      />
    </div>
  )
}
