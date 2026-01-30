'use client'

import { Plus } from 'lucide-react'
import { useState } from 'react'
import { simulationStatusTranslation, simulationTypeTranslation } from 'translations'

import { Button, DataTable, SubHeader, useFilters, mapColumns } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { ColumnFilter } from '../../_components/filters/column-filter'
import { DateRangeFilter } from '../../_components/filters/date-range-filter'
import { DropDownFilter } from '../../_components/filters/dropdown-filter'
import { SearchBar } from '../../_components/filters/search-filter'
import { CreateSimulationDrawer } from './drawers/create-simulation-drawer'
import { SimulationDetailDrawer } from './drawers/simulation-detail-drawer'
import { getSimulationsColumns, SimulationsColumns } from './simulations.columns'

interface SimulationsListTableProps {
  data: SimulationsColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const SimulationsListTable: React.FC<SimulationsListTableProps> = ({ data, pagination }) => {
  const { getFilter } = useFilters()
  const [isCreateDrawerOpen, setIsCreateDrawerOpen] = useState(false)
  const [isViewDrawerOpen, setIsViewDrawerOpen] = useState(false)
  const [selectedSimulation, setSelectedSimulation] = useState<SimulationsColumns | undefined>()

  const handleViewSimulation = (id: string) => {
    const simulation = data.find((sim) => sim.id === id)
    if (simulation) {
      setSelectedSimulation(simulation)
      setIsViewDrawerOpen(true)
    }
  }

  const columns = getSimulationsColumns(handleViewSimulation)
  const mappedColumns = mapColumns(columns)
  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  const simulationStatusOptions = Object.entries(simulationStatusTranslation).map(([id, value]) => ({ id, value }))

  const simulationTypeOptions = Object.entries(simulationTypeTranslation).map(([id, value]) => ({ id, value }))

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <SubHeader title="Listado de Simulaciones" />
          <Button
            variant="primary"
            icon={<Plus size={16} />}
            onClick={() => setIsCreateDrawerOpen(true)}
          >
            Crear Simulación
          </Button>
        </div>
      </div>

      <div className="flex flex-row items-end justify-between">
        <div className="flex flex-row gap-2">
          <SearchBar className="w-[300px]" />
          <DateRangeFilter />
          <DropDownFilter title="Tipo" dropDownValues={simulationTypeOptions} filterName="type" />
          <DropDownFilter title="Estado" dropDownValues={simulationStatusOptions} filterName="status" />
        </div>
        <ColumnFilter columns={mappedColumns} />
      </div>

      <div className="overflow-x-auto">
        <DataTable<SimulationsColumns, unknown>
          columns={columns}
          data={data}
          page={pagination.currentPage}
          pageSize={pagination.pageSize}
          total={pagination.totalCount / Math.max(pagination.pageSize, 1)}
          loading={false}
          baseRedirectUrl="/simulations"
          hiddenColumns={hiddenCols}
          hidePagination
        />
      </div>

      <CustomPagination {...pagination} />

      <CreateSimulationDrawer open={isCreateDrawerOpen} onOpenChange={setIsCreateDrawerOpen} />
      
      {selectedSimulation && (
        <SimulationDetailDrawer
          open={isViewDrawerOpen}
          onOpenChange={setIsViewDrawerOpen}
          simulation={selectedSimulation}
        />
      )}
    </div>
  )
}

export default SimulationsListTable
