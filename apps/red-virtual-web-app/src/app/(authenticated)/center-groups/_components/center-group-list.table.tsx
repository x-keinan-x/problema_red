'use client'

import { Plus } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { booleanToText, distributionChannelTranslation } from 'translations'

import { Button, DataTable, SubHeader, useFilters, ConfirmDeleteDialog, useAlertContext } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { deleteCenterGroupAction } from '../_actions/delete-center-group.action'
import { ColumnFilter } from '../../_components/filters/column-filter'
import { DropDownFilter } from '../../_components/filters/dropdown-filter'
import { SearchBar } from '../../_components/filters/search-filter'
import { CenterGroupColumns, getCenterGroupColumns } from './center-group-list.columns'
import { CenterGroupDetailDrawer } from './drawers/center-group-detail-drawer'
import { CreateCenterGroupDrawer } from './drawers/create-center-group-drawer'
import { EditCenterGroupDrawer } from './drawers/edit-center-group-drawer'

interface CenterGroupListTableProps {
  data: CenterGroupColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const CenterGroupListTable: React.FC<CenterGroupListTableProps> = ({ data, pagination }) => {
  const { getFilter } = useFilters()
  const { showSuccess, showError } = useAlertContext()
  const router = useRouter()
  const [isCreateDrawerOpen, setIsCreateDrawerOpen] = useState(false)
  const [editingCenterGroupId, setEditingCenterGroupId] = useState<string | undefined>()
  const [detailState, setDetailState] = useState<{
    centerGroupId: string
    mode: 'view' | 'edit'
  } | null>(null)
  const [deleteDialogState, setDeleteDialogState] = useState<{
    id: string
    name: string
  } | null>(null)

  const handleEdit = (id: string) => {
    setEditingCenterGroupId(id)
  }

  const handleEditCenters = (id: string) => {
    setDetailState({ centerGroupId: id, mode: 'edit' })
  }

  const handleViewCenters = (id: string) => {
    setDetailState({ centerGroupId: id, mode: 'view' })
  }

  const handleDelete = (id: string) => {
    const centerGroup = data.find((cg) => cg.id === id)
    if (centerGroup) {
      setDeleteDialogState({ id: centerGroup.id, name: centerGroup.name })
    }
  }

  const confirmDeleteCenterGroup = async () => {
    if (!deleteDialogState) return

    const result = await deleteCenterGroupAction({ id: deleteDialogState.id })

    if (result.success) {
      showSuccess(
        'Agrupador de centros eliminado',
        'El grupo de centros ha sido eliminado exitosamente',
      )
      setDeleteDialogState(null)
      router.refresh()
    } else {
      showError('Error al eliminar grupo de centros', result.message)
    }
  }

  const channels = Object.entries(distributionChannelTranslation).map(([id, value]) => ({
    id,
    value,
  }))
  const booleanOptions = [
    { id: 'true', value: booleanToText(true) },
    { id: 'false', value: booleanToText(false) },
  ]

  const columns = getCenterGroupColumns(
    handleEdit,
    handleEditCenters,
    handleDelete,
    handleViewCenters,
  )

  const mappedColumns = columns
    .filter((col) => !!col.id)
    .map((col) => ({ id: col.id ?? '', value: String(col.header) }))

  const hiddenCols =
    getFilter('hiddenCols')
      ?.split(',')
      .map((c) => c.trim()) || []

  const editingCenterGroup = editingCenterGroupId
    ? data.find((cg) => cg.id === editingCenterGroupId)
    : undefined

  const detailCenterGroup = detailState
    ? data.find((cg) => cg.id === detailState.centerGroupId)
    : undefined

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <SubHeader title="Agrupador de Centros" />
          <Button variant="primary" icon={<Plus />} onClick={() => setIsCreateDrawerOpen(true)}>
            Agregar
          </Button>
        </div>
      </div>

      <div className="flex flex-row items-end justify-between">
        <div className="flex flex-row gap-2">
          <SearchBar className="w-[300px]" />
          <DropDownFilter
            title="Canal"
            filterName="distributionChannels"
            dropDownValues={channels}
          />
          <DropDownFilter title="Vigencia" filterName="isActive" dropDownValues={booleanOptions} />
        </div>
        <ColumnFilter columns={mappedColumns} />
      </div>

      <div className="overflow-x-auto">
        <DataTable<CenterGroupColumns, unknown>
          columns={columns}
          data={data}
          page={pagination.currentPage}
          pageSize={pagination.pageSize}
          total={pagination.totalCount / Math.max(pagination.pageSize, 1)}
          loading={false}
          baseRedirectUrl="/center-groups"
          hiddenColumns={hiddenCols}
          hidePagination
        />
      </div>

      <CustomPagination {...pagination} />

      <CreateCenterGroupDrawer open={isCreateDrawerOpen} onOpenChange={setIsCreateDrawerOpen} />

      {editingCenterGroup && (
        <EditCenterGroupDrawer
          open={!!editingCenterGroupId}
          onOpenChange={(open) => !open && setEditingCenterGroupId(undefined)}
          data={editingCenterGroup}
        />
      )}

      {detailState && (
        <CenterGroupDetailDrawer
          open={!!detailState}
          onOpenChange={(open) => !open && setDetailState(null)}
          centerGroupId={detailState.centerGroupId}
          centerGroupName={detailCenterGroup?.name}
          mode={detailState.mode}
        />
      )}

      <ConfirmDeleteDialog
        open={!!deleteDialogState}
        onOpenChange={(open) => !open && setDeleteDialogState(null)}
        itemName={deleteDialogState?.name}
        onConfirm={confirmDeleteCenterGroup}
        title="¿Eliminar agrupador de centros?"
        description="Esta acción es irreversible."
        deletedReasonInput={false}
      />
    </div>
  )
}

export default CenterGroupListTable
