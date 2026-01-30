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

import { softDeleteComplementaryGroupAction } from '../_actions/soft-delete-complementary-group.action'
import { ColumnFilter } from '../../_components/filters/column-filter'
import { SearchBar } from '../../_components/filters/search-filter'
import {
  getComplementaryGroupColumns,
  ComplementaryGroupColumns,
} from './complementary-group-list.columns'
import { ComplementaryGroupProductsDrawer } from './drawers/complementary-group-products-drawer'
import { CreateComplementaryGroupDrawer } from './drawers/create-complementary-group-drawer'
import { EditComplementaryGroupDrawer } from './drawers/edit-complementary-group-drawer'

interface ComplemenataryGroupListTableProps {
  data: ComplementaryGroupColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const ComplemenataryGroupListTable: FC<ComplemenataryGroupListTableProps> = ({
  data,
  pagination,
}) => {
  const [groupToDelete, setGroupToDelete] = useState<ComplementaryGroupColumns | null>(null)
  const [createDrawerOpen, setCreateDrawerOpen] = useState(false)
  const [groupToEdit, setGroupToEdit] = useState<string | null>(null)
  const [groupToShowProducts, setGroupToShowProducts] = useState<ComplementaryGroupColumns | null>(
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

    const result = await softDeleteComplementaryGroupAction(groupToDelete.id, deletedReason)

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
    getComplementaryGroupColumns(showEditGroupDrawer, handleDeleteGroup, showProductsDrawer),
  )

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <SubHeader title="Listado de grupo complementario de productos" />
          <div className="flex gap-2">
            <ExportToExcelButton entity={ExportableEntity.COMPLEMENTARY_GROUPS} />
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
        <DataTable<ComplementaryGroupColumns, unknown>
          columns={getComplementaryGroupColumns(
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

      <CreateComplementaryGroupDrawer
        title="Crear Grupo Complementario"
        open={createDrawerOpen}
        onOpenChange={setCreateDrawerOpen}
      />

      {groupToEdit && (
        <EditComplementaryGroupDrawer
          title="Editar Grupo Complementario"
          open={!!groupToEdit}
          onOpenChange={(open) => !open && setGroupToEdit(null)}
          group={data.find((g) => g.id === groupToEdit)}
        />
      )}

      {groupToShowProducts && (
        <ComplementaryGroupProductsDrawer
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

export default ComplemenataryGroupListTable
