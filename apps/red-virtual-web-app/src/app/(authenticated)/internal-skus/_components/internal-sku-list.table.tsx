'use client'

import { Link, Plus } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React, { FC, useState } from 'react'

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

import { softDeleteInternalSkuAction } from '../_actions/soft-delete-internal-sku.action'
import { useGetInternalSkuByIdFetcher } from '../_fetchers/use-get-internal-sku.fetcher'
import { mapInternalSkuDataToKeyValuePair } from '../_utils/map-internal-sku-data-to-key-value-pair'
import { mapInternalSkuToForm } from '../_utils/map-internal-sku-to-form'
import { mapInternalSkuToKeyValuePair } from '../_utils/map-internal-sku-to-key-value-pair'
import { mapPackagingsToColumnsData } from '../_utils/map-packagings-to-columns-data'
import { ColumnFilter } from '../../_components/filters/column-filter'
import { SearchBar } from '../../_components/filters/search-filter'
import { useGetPackagingsByInternalSkuDetailIdFetcher } from '../../_fetchers/use-get-packagings-by-internal-sku-id.fetcher'
import { CreateInternalSkuDrawer } from './drawers/create-internal-sku-drawer'
import { CreateOfferorSkuDrawer } from './drawers/create-offeror-sku-drawer'
import { EditInternalSkuDrawer } from './drawers/edit-internal-sku-drawer'
import { InternalSkuDetailsDrawer } from './drawers/internal-sku-details-drawer'
import { PackagingsDrawer } from './drawers/packagings-drawer'
import { getInternalSkuColumns, InternalSkuColumns } from './internal-sku-list.columns'
interface InternalSkuListTableProps {
  data: InternalSkuColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const InternalSkuListTable: FC<InternalSkuListTableProps> = ({ data, pagination }) => {
  const [internalSkuDetailId, setInternalSkuDetailId] = useState<string>()
  const [internalSkuData, setInternalSkuData] = useState<InternalSkuColumns>()
  const [packagingDrawerOpen, setPackagingsDrawerOpen] = useState<boolean>(false)
  const [showCreateOfferorSkuDrawer, setShowCreateOfferorSkuDrawer] = useState<boolean>(false)
  const [showCreateInternalSkuDrawer, setShowCreateInternalSkuDrawer] = useState<boolean>(false)
  const [showInternalSkuDetailsDrawer, setShowInternalSkuDetailsDrawer] = useState<boolean>(false)
  const [showEditInternalSkuDrawer, setShowEditInternalSkuDrawer] = useState<boolean>(false)
  const [skuToDelete, setSkuToDelete] = useState<InternalSkuColumns | null>(null)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const { showSuccess, showError } = useAlertContext()
  const router = useRouter()
  const { getFilter } = useFilters()
  const mappedColumns = mapColumns(
    getInternalSkuColumns(handleShowEditSkuDrawer, undefined, undefined, showPackagingDrawer),
  )

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  function showPackagingDrawer(id: string) {
    setPackagingsDrawerOpen(true)
    setInternalSkuDetailId(id)
  }

  function handleShowEditSkuDrawer(id: string) {
    setInternalSkuDetailId(id)
    setShowEditInternalSkuDrawer(true)
  }

  function handleCreateOfferorDrawer() {
    setShowCreateOfferorSkuDrawer(true)
  }

  function handleCreateInternalSkuDrawer() {
    setShowCreateInternalSkuDrawer(true)
  }

  function handleShowInternalSkuDetailsDrawer(id: string) {
    setInternalSkuDetailId(id)
    setShowInternalSkuDetailsDrawer(true)
  }

  function handleDeleteInternalSku(id: string) {
    const sku = data.find((sku) => sku.id === id)
    if (sku) {
      setSkuToDelete(sku)
      setDeleteDialogOpen(true)
    }
  }

  async function confirmDelete(deletedReason?: string) {
    if (!skuToDelete) return

    const result = await softDeleteInternalSkuAction(skuToDelete.id, deletedReason)

    if (result.success) {
      showSuccess(
        'SKU eliminado',
        `El SKU "${skuToDelete.certificateGloss}" ha sido eliminado exitosamente`,
      )
      setDeleteDialogOpen(false)
      setSkuToDelete(null)
      router.refresh()
    } else {
      showError('Error al eliminar SKU', result.message)
    }
  }

  const { data: packagings, isLoading: isPackagingsLoading } =
    useGetPackagingsByInternalSkuDetailIdFetcher(internalSkuDetailId)

  const { data: internalSku } = useGetInternalSkuByIdFetcher(internalSkuDetailId)

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <SubHeader title="Listado de Sku Internos" />
          <div className="flex gap-2">
            <Button variant="primary" icon={<Plus />} onClick={handleCreateInternalSkuDrawer}>
              Agregar
            </Button>
            <Button variant="secondary" onClick={handleCreateOfferorDrawer}>
              <Link className="size-4" />
              Asociar Sku Oferente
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
        <DataTable<InternalSkuColumns, unknown>
          columns={getInternalSkuColumns(
            handleShowEditSkuDrawer,
            handleDeleteInternalSku,
            handleShowInternalSkuDetailsDrawer,
            showPackagingDrawer,
            setInternalSkuData,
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

      <PackagingsDrawer
        title="Embalaje"
        open={packagingDrawerOpen}
        onOpenChange={setPackagingsDrawerOpen}
        packagings={packagings ? mapPackagingsToColumnsData(packagings) : []}
        isPackagingsDataTableLoading={isPackagingsLoading}
        internalSkuData={
          internalSkuData ? mapInternalSkuDataToKeyValuePair(internalSkuData) : undefined
        }
        internalSkuDetailId={internalSkuDetailId ?? ''}
      />
      <CreateOfferorSkuDrawer
        title="Asociar Sku oferente a Sku interno"
        open={showCreateOfferorSkuDrawer}
        onOpenChange={setShowCreateOfferorSkuDrawer}
      />
      <CreateInternalSkuDrawer
        title="Crear Sku interno"
        open={showCreateInternalSkuDrawer}
        onOpenChange={setShowCreateInternalSkuDrawer}
      />
      <InternalSkuDetailsDrawer
        title="Detalles de Sku interno"
        open={showInternalSkuDetailsDrawer}
        onOpenChange={setShowInternalSkuDetailsDrawer}
        internalSkuDetails={internalSku ? mapInternalSkuToKeyValuePair(internalSku) : undefined}
      />
      <EditInternalSkuDrawer
        title="Editar Sku interno"
        id={internalSkuDetailId ?? ''}
        isOpen={showEditInternalSkuDrawer}
        onOpenChange={setShowEditInternalSkuDrawer}
        defaultValues={internalSku ? mapInternalSkuToForm(internalSku) : undefined}
      />
      <ConfirmDeleteDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        itemName={skuToDelete?.certificateGloss}
        onConfirm={confirmDelete}
        deletedReasonPlaceholder="Ej: SKU descontinuado, error en datos..."
      />
    </div>
  )
}

export default InternalSkuListTable
