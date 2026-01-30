'use client'

import { ExportToExcelButton } from '@shared-components/export-to-excel-button'
import { AssignmentModel, ExportableEntity, FamilyType, Gender } from 'domain-clean/enums'
import { Plus } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React, { FC, useState } from 'react'
import { familyTypeTranslation, assignmentModelTranslation, genderTranslation } from 'translations'

import {
  Button,
  DataTable,
  mapColumns,
  SubHeader,
  useFilters,
  ConfirmDeleteDialog,
  useAlertContext,
} from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { softDeleteFamilyAction } from '../_actions/soft-delete-family.action'
import { useGetFamilyDetailFetcher } from '../_fetchers/get-family-detail.fetcher'
import { ColumnFilter } from '../../_components/filters/column-filter'
import { DropDownFilter } from '../../_components/filters/dropdown-filter'
import { SearchBar } from '../../_components/filters/search-filter'
import { CreateFamilyDrawer } from './drawers/create-family-drawer'
import { EditFamilyDrawer } from './drawers/edit-family-drawer'
import { FamilyInfoDrawer } from './drawers/family-info-drawer'
import { getFamilyColumns, FamilyColumns } from './family-list.columns'

interface FamilyListTableProps {
  data: FamilyColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const FamilyListTable: FC<FamilyListTableProps> = ({ data, pagination }) => {
  const [familyToDelete, setFamilyToDelete] = useState<FamilyColumns | null>(null)
  const [createDrawerOpen, setCreateDrawerOpen] = useState(false)
  const [familyToEdit, setFamilyToEdit] = useState<string | null>(null)
  const [familyToShowInfo, setFamilyToShowInfo] = useState<string | null>(null)
  const { showSuccess, showError } = useAlertContext()
  const router = useRouter()

  const activeFamilyId = familyToEdit || familyToShowInfo
  const { data: familyData } = useGetFamilyDetailFetcher({ familyId: activeFamilyId })

  function showCreateFamilyDrawer() {
    setCreateDrawerOpen(true)
  }

  function showEditFamilyDrawer(familyId: string) {
    setFamilyToEdit(familyId)
  }

  function showInfoDrawer(familyId: string) {
    setFamilyToShowInfo(familyId)
  }

  function handleDeleteFamily(familyId: string) {
    const family = data.find((f) => f.id === familyId)
    if (family) {
      setFamilyToDelete(family)
    }
  }

  async function confirmDelete(deletedReason?: string) {
    if (!familyToDelete) return

    const result = await softDeleteFamilyAction(familyToDelete.id, deletedReason)

    if (result.success) {
      showSuccess('Familia eliminada', result.message)
      setFamilyToDelete(null)
      router.refresh()
    } else {
      showError('Error al eliminar', result.message)
    }
  }

  const { getFilter } = useFilters()
  const mappedColumns = mapColumns(
    getFamilyColumns(showEditFamilyDrawer, showInfoDrawer, handleDeleteFamily),
  )

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  // Prepare filter data
  const familyTypeOptions = Object.values(FamilyType).map((type) => ({
    id: type,
    value: familyTypeTranslation[type],
  }))

  const assignmentModelOptions = Object.values(AssignmentModel).map((model) => ({
    id: model,
    value: assignmentModelTranslation[model],
  }))

  const binaryOptions = [
    { id: 'true', value: 'Sí' },
    { id: 'false', value: 'No' },
  ]
  const payrollQuestionOptions = binaryOptions

  const requieresSizeOptions = binaryOptions

  const genderOptions = Object.values(Gender).map((gender) => ({
    id: gender,
    value: genderTranslation[gender],
  }))

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <SubHeader title="Listado de Familias" />
          <div className="flex gap-2">
            <ExportToExcelButton entity={ExportableEntity.FAMILIES} />
            <Button variant="primary" icon={<Plus />} onClick={showCreateFamilyDrawer}>
              Agregar
            </Button>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <SearchBar className="w-[240px]" />
          <DropDownFilter
            title="Tipo Familia"
            dropDownValues={familyTypeOptions}
            filterName="familyType"
          />
          <DropDownFilter
            title="Modelo de Asignación"
            dropDownValues={assignmentModelOptions}
            filterName="assignmentModel"
          />
          <DropDownFilter
            title="Pregunta Nómina"
            dropDownValues={payrollQuestionOptions}
            filterName="payrollQuestion"
          />
          <DropDownFilter
            title="Requiere Talla"
            dropDownValues={requieresSizeOptions}
            filterName="requiresSize"
          />
          <DropDownFilter title="Género" dropDownValues={genderOptions} filterName="gender" />
        </div>
        <div className="flex justify-end lg:justify-start">
          <ColumnFilter columns={mappedColumns} />
        </div>
      </div>
      <div className="overflow-x-auto">
        <DataTable<FamilyColumns, unknown>
          columns={getFamilyColumns(showEditFamilyDrawer, showInfoDrawer, handleDeleteFamily)}
          data={data}
          page={pagination.currentPage}
          pageSize={pagination.pageSize}
          total={pagination.totalCount}
          loading={false}
          hiddenColumns={hiddenCols}
          hidePagination
        />
      </div>
      <CustomPagination {...pagination} />

      <ConfirmDeleteDialog
        open={!!familyToDelete}
        onOpenChange={(open) => !open && setFamilyToDelete(null)}
        onConfirm={confirmDelete}
        itemName={familyToDelete?.name}
        deletedReasonPlaceholder="Ej: Familia descontinuada, error en datos..."
      />

      <CreateFamilyDrawer
        title="Crear Familia de Producto"
        open={createDrawerOpen}
        onOpenChange={setCreateDrawerOpen}
      />

      {familyData && familyToEdit && (
        <EditFamilyDrawer
          title="Editar Familia de Producto"
          open={!!familyToEdit}
          onOpenChange={(open) => !open && setFamilyToEdit(null)}
          family={familyData}
        />
      )}

      <FamilyInfoDrawer
        title="Información de Familia"
        open={!!familyToShowInfo}
        onOpenChange={(open) => !open && setFamilyToShowInfo(null)}
        family={familyToShowInfo ? familyData : undefined}
      />
    </div>
  )
}

export default FamilyListTable
