'use client'

import { CenterStatus, Region, Commune } from 'domain-clean/enums'
import { useState } from 'react'
import { priorityTranslation, weekdayTranslation } from 'translations'

import { DataTable, Button } from 'ui'

import { useListCentersByGroupFetcher } from '../../_fetchers/use-list-centers-by-group.fetcher'
import { ControlledDropDownFilter } from '../../../_components/filters/controlled/controlled-dropdown-filter'
import ControlledPagination from '../../../_components/filters/controlled/controlled-pagination'
import { ControlledSearchFilter } from '../../../_components/filters/controlled/controlled-search-filter'
import { LocationFilters } from '../../../_components/filters/location-filters'
import { CenterGroupCentersColumns, getCenterGroupCentersColumns } from './center-group-centers.columns'

interface CenterGroupCentersTableProps {
  centerGroupId: string
  onRemoveCenters?: (centerIds: string[]) => void
  onRemoveAllCenters?: () => void
}

export const CenterGroupCentersTable = ({
  centerGroupId,
  onRemoveCenters,
  onRemoveAllCenters,
}: CenterGroupCentersTableProps) => {
  const [page, setPage] = useState<number>(1)
  const [pageSize, setPageSize] = useState<number>(10)
  const [searchFilter, setSearchFilter] = useState<string>('')
  const [selectedPriorities, setSelectedPriorities] = useState<string[]>([])
  const [selectedPickedUpDays, setSelectedPickedUpDays] = useState<string[]>([])
  const [selectedRegions, setSelectedRegions] = useState<Region[]>([])
  const [selectedCommunes, setSelectedCommunes] = useState<Commune[]>([])

  const priorities = Object.entries(priorityTranslation).map(([id, value]) => ({ id, value }))
  const pickedUpDays = Object.entries(weekdayTranslation).map(([id, value]) => ({ id, value }))

  const { data, isLoading } = useListCentersByGroupFetcher({
    centerGroupId,
    page,
    pageSize,
    search: searchFilter,
    status: [CenterStatus.ACTIVE],
    priorities: selectedPriorities,
    pickedUpDays: selectedPickedUpDays,
    regions: selectedRegions,
    communes: selectedCommunes,
  })

  const centers: CenterGroupCentersColumns[] =
    data?.centers.map((center) => ({
      id: center.id,
      osDisplayId: center.socialOrganization?.displayId || 0,
      osName: center.socialOrganization?.name || '-',
      osLegalName: center.socialOrganization?.legalName || null,
      centerName: center.name,
    })) || []

  const paginationData = data?.pagination || {
    currentPage: page,
    totalCount: 0,
    pageSize,
  }

  const columns = getCenterGroupCentersColumns(onRemoveCenters)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <ControlledSearchFilter
            searchState={searchFilter}
            setSearchState={setSearchFilter}
            placeholder="Buscar..."
            className="w-full max-w-md"
          />
          <LocationFilters
            controlled
            selectedRegions={selectedRegions}
            selectedCommunes={selectedCommunes}
            onRegionsChange={setSelectedRegions}
            onCommunesChange={setSelectedCommunes}
          />
          <ControlledDropDownFilter
            title="Prioridad"
            dropDownValues={priorities}
            selectedValues={selectedPriorities}
            onChange={setSelectedPriorities}
          />
          <ControlledDropDownFilter
            title="Días retiro"
            dropDownValues={pickedUpDays}
            selectedValues={selectedPickedUpDays}
            onChange={setSelectedPickedUpDays}
          />
        </div>
        {onRemoveAllCenters && (
          <Button variant="secondary" onClick={onRemoveAllCenters}>
            Eliminar todos
          </Button>
        )}
      </div>

      <DataTable
        columns={columns}
        data={centers}
        page={paginationData.currentPage}
        pageSize={paginationData.pageSize}
        total={paginationData.totalCount}
        loading={isLoading}
        hidePagination
        tableMinWidthClass="min-w-full"
      />

      <ControlledPagination
        {...paginationData}
        setPage={setPage}
        setPageSize={setPageSize}
        showPageSizeSelector={true}
      />
    </div>
  )
}
