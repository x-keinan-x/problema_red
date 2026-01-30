'use client'

import { ExportToExcelButton } from '@shared-components/export-to-excel-button'
import { ExportableEntity } from 'domain-clean/enums'
import { Plus } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React, { FC, useState } from 'react'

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

import { softDeleteSubstituteGroupAction } from '../_actions/soft-delete-substitute-group.action'
import { ColumnFilter } from '../../_components/filters/column-filter'
import { SearchBar } from '../../_components/filters/search-filter'
import { CreateSubstituteGroupDrawer } from './drawers/create-substitute-group-drawer'
import { EditSubstituteGroupDrawer } from './drawers/edit-substitute-group-drawer'
import { SubstituteGroupProductsDrawer } from './drawers/substitute-group-products-drawer'
import { getSubstituteGroupColumns, SubstituteGroupColumns } from './substitute-group-list.columns'

interface SubstituteGroupListTableProps {
  data: SubstituteGroupColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const SubstituteGroupListTable: FC<SubstituteGroupListTableProps> = ({ data, pagination }) => {
  const [groupToDelete, setGroupToDelete] = useState<SubstituteGroupColumns | null>(null)
  const [createDrawerOpen, setCreateDrawerOpen] = useState(false)
  const [groupToEdit, setGroupToEdit] = useState<string | null>(null)
  const [groupToShowProducts, setGroupToShowProducts] = useState<SubstituteGroupColumns | null>(
    null,
  )
  const { showSuccess, showError } = useAlertContext()
  const router = useRouter()

  function showCreateGroupDrawer() {
    setCreateDrawerOpen(true)
  }

  function showEditGroupDrawer(groupId: string) {
    setGroupToEdit(groupId)
  }

  function showProductsDrawer(groupId: string) {
    const group = data.find((g) => g.id === groupId)
    if (group) {
      setGroupToShowProducts(group)
    }
  }

  function handleDeleteGroup(groupId: string) {
    const group = data.find((g) => g.id === groupId)
    if (group) {
      setGroupToDelete(group)
    }
  }

  async function confirmDelete(deletedReason?: string) {
    if (!groupToDelete) return

    const result = await softDeleteSubstituteGroupAction(groupToDelete.id, deletedReason)

    if (result.success) {
      showSuccess('Grupo sustituto eliminado', result.message)
      setGroupToDelete(null)
      router.refresh()
    } else {
      showError('Error al eliminar', result.message)
    }
  }

  const { getFilter } = useFilters()
  const mappedColumns = mapColumns(
    getSubstituteGroupColumns(showEditGroupDrawer, handleDeleteGroup, showProductsDrawer),
  )

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <SubHeader title="Listado de Grupos Sustitutos" />
          <div className="flex gap-2">
            <ExportToExcelButton entity={ExportableEntity.SUBSTITUTE_GROUPS} />
            <Button variant="primary" icon={<Plus />} onClick={showCreateGroupDrawer}>
              Agregar
            </Button>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <SearchBar className="w-[240px]" />
        </div>
        <div className="flex justify-end lg:justify-start">
          <ColumnFilter columns={mappedColumns} />
        </div>
      </div>
      <div className="overflow-x-auto">
        <DataTable<SubstituteGroupColumns, unknown>
          columns={getSubstituteGroupColumns(
            showEditGroupDrawer,
            handleDeleteGroup,
            showProductsDrawer,
          )}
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

      <CreateSubstituteGroupDrawer
        title="Crear Grupo Sustituto"
        open={createDrawerOpen}
        onOpenChange={setCreateDrawerOpen}
      />

      {groupToEdit && (
        <EditSubstituteGroupDrawer
          title="Editar Grupo Sustituto"
          open={!!groupToEdit}
          onOpenChange={(open) => !open && setGroupToEdit(null)}
          group={data.find((g) => g.id === groupToEdit)}
        />
      )}

      {groupToShowProducts && (
        <SubstituteGroupProductsDrawer
          title="Productos asociados"
          open={!!groupToShowProducts}
          onOpenChange={(open) => !open && setGroupToShowProducts(null)}
          group={groupToShowProducts}
        />
      )}

      <ConfirmDeleteDialog
        open={!!groupToDelete}
        onOpenChange={(open) => !open && setGroupToDelete(null)}
        onConfirm={confirmDelete}
        itemName={groupToDelete?.name}
        deletedReasonPlaceholder="Ej: Grupo descontinuado, error en datos..."
      />
    </div>
  )
}

export default SubstituteGroupListTable
