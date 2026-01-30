'use client'

import { useQueryClient } from '@tanstack/react-query'
import { Plus } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React, { FC, useState } from 'react'
import { itemsGroupStatusTranslation } from 'translations'

import {
  Button,
  ConfirmDeleteDialog,
  DataTable,
  mapColumns,
  SubHeader,
  useAlertContext,
  useFilters,
} from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { softDeleteItemsGroupAction } from '../_actions/soft-delete-items-group.action'
import { useGetItemsGroupStatsFetcher } from '../_fetchers/use-get-items-group-stats'
import { useListEntryDispatchGuideItemsByItemsGroupIdFetcher } from '../_fetchers/use-list-entry-dispatch-guide-items-by-items-group-id.fetcher'
import { mapEntryDispatchGuideItemToItemsGroupDetailColumnData } from '../_utils/map-entry-dispatch-guide-item-to-items-group-detail-column-data'
import { ColumnFilter } from '../../_components/filters/column-filter'
import { DropDownFilter } from '../../_components/filters/dropdown-filter'
import { SearchBar } from '../../_components/filters/search-filter'
import { CreateItemsGroupDrawer } from './drawers/create-items-group-drawer'
import { DetailsItemsGroupDrawer } from './drawers/details-items-group-drawer'
import { EditItemsGroupDrawer } from './drawers/edit-items-group-drawer'
import { getItemsGroupColumns, ItemsGroupColumns } from './items-groups-list.columns'
import { ItemsGroupStats } from './items-groups-stats'

interface ItemsGroupListTableProps {
  data: ItemsGroupColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const ItemsGroupListTable: FC<ItemsGroupListTableProps> = ({ data, pagination }) => {
  const [createDrawerOpen, setCreateDrawerOpen] = useState(false)
  const [detailsDrawerOpen, setDetailsDrawerOpen] = useState(false)
  const [editDrawerOpen, setEditDrawerOpen] = useState(false)
  const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState(false)
  const [itemsGroupId, setItemsGroupId] = useState<string>()

  const router = useRouter()
  const queryClient = useQueryClient()
  const { showError, showSuccess } = useAlertContext()
  const { getFilter } = useFilters()
  const mappedColumns = mapColumns(getItemsGroupColumns())

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  const status = Object.entries(itemsGroupStatusTranslation).map(([id, value]) => ({
    id,
    value,
  }))

  const { data: itemsGroupStats } = useGetItemsGroupStatsFetcher()

  const confirmDelete = async (deletedReason?: string) => {
    try {
      if (!itemsGroupId) throw new Error('El ID es requerido para eliminar el pallet')
      const { success, message } = await softDeleteItemsGroupAction(itemsGroupId, deletedReason)

      if (!success) {
        showError(message)

        return
      }
      showSuccess('Grupo de ítems creado exitosamente')
      router.refresh()
      queryClient.invalidateQueries({ queryKey: ['items-group-stats'] })
    } catch (error) {
      if (error instanceof Error) {
        showError(error.message)
      }
    }
  }

  function showCreateItemsGroupDrawer() {
    setCreateDrawerOpen(true)
  }

  function showDetailsItemsGroupDrawer(id: string) {
    setDetailsDrawerOpen(true)
    setItemsGroupId(id)
  }

  function showEditItemsGroupDrawer(id: string) {
    setEditDrawerOpen(true)
    setItemsGroupId(id)
  }

  function showDeleteItemsGroupConfirmation(id: string) {
    setDeleteConfirmationOpen(true)
    setItemsGroupId(id)
  }

  const { data: entryDispatchGuideItems } =
    useListEntryDispatchGuideItemsByItemsGroupIdFetcher(itemsGroupId)

  const entryDispatchGuidesAsColumnsData = entryDispatchGuideItems
    ? mapEntryDispatchGuideItemToItemsGroupDetailColumnData(entryDispatchGuideItems)
    : []

  const defaultValues = data.find((ig) => ig.id === itemsGroupId)

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <SubHeader title="Palletizado" />
          <div className="flex gap-2">
            <Button variant="primary" icon={<Plus />} onClick={showCreateItemsGroupDrawer}>
              Agregar
            </Button>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <SearchBar className="w-[240px]" />
          <DropDownFilter title="Estado" dropDownValues={status} filterName="status" />
        </div>
        <div className="flex justify-end lg:justify-start">
          <ColumnFilter columns={mappedColumns} />
        </div>
      </div>
      <div className="overflow-x-auto">
        <DataTable<ItemsGroupColumns, unknown>
          columns={getItemsGroupColumns(
            showDetailsItemsGroupDrawer,
            showEditItemsGroupDrawer,
            showDeleteItemsGroupConfirmation,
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

      <CreateItemsGroupDrawer
        title="Agregar nuevo pallet"
        open={createDrawerOpen}
        onOpenChange={setCreateDrawerOpen}
      />

      <EditItemsGroupDrawer
        id={itemsGroupId || ''}
        title="Editar pallet"
        open={editDrawerOpen}
        onOpenChange={setEditDrawerOpen}
        defaultValues={defaultValues}
      />

      <DetailsItemsGroupDrawer
        title="Detalle Pallet"
        open={detailsDrawerOpen}
        onOpenChange={setDetailsDrawerOpen}
        data={entryDispatchGuidesAsColumnsData}
      />

      <ConfirmDeleteDialog
        open={deleteConfirmationOpen}
        onOpenChange={setDeleteConfirmationOpen}
        onConfirm={confirmDelete}
        deletedReasonPlaceholder="Ej: Error al crear pallet, nombre equivocado, etc..."
      />

      <ItemsGroupStats stats={itemsGroupStats} />
    </div>
  )
}

export default ItemsGroupListTable
