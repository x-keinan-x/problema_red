'use client'

import { Plus } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React, { FC, useState } from 'react'

import {
  DataTable,
  mapColumns,
  SubHeader,
  useFilters,
  ConfirmDeleteDialog,
  useAlertContext,
} from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { softDeleteSealAction } from '../_actions/soft-delete-seal-action'
import { ColumnFilter } from '../../_components/filters/column-filter'
import { SearchBar } from '../../_components/filters/search-filter'
import { CreateSealDrawer } from './drawers/create-seal-drawer'
import { EditSealDrawer } from './drawers/edit-seal-drawer'
import { getSealColumns, SealColumns } from './seal-list.columns'

interface SealListTableProps {
  data: SealColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

export interface SealEditValues {
  id?: string
  gloss?: string
}

const SealListTable: FC<SealListTableProps> = ({ data, pagination }) => {
  const [isCreateDrawerOpen, setIsCreateDrawerOpen] = React.useState<boolean>(false)
  const [sealToEdit, setSealToEdit] = useState<SealEditValues>()
  const [sealToDelete, setSealToDelete] = useState<SealColumns | null>(null)
  const { showSuccess, showError } = useAlertContext()
  const router = useRouter()

  function showCreateSealDrawer() {
    setIsCreateDrawerOpen(true)
  }

  function showEditSealDrawer(id: string, gloss: string) {
    setSealToEdit({ id, gloss })
  }

  function handleDeleteSeal(sealId: string) {
    const seal = data.find((seal) => seal.id === sealId)
    if (seal) {
      setSealToDelete(seal)
    }
  }

  async function confirmDelete(deletedReason?: string) {
    if (!sealToDelete) return

    const result = await softDeleteSealAction(sealToDelete.id, deletedReason)

    if (result.success) {
      showSuccess(
        'Sello eliminado',
        `El sello "${sealToDelete.gloss}" ha sido eliminado exitosamente`,
      )
      setSealToDelete(null)
      router.refresh()
    } else {
      showError('Error al eliminar sello', result.message)
    }
  }

  const { getFilter } = useFilters()
  const mappedColumns = mapColumns(getSealColumns(showEditSealDrawer, handleDeleteSeal))

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  return (
    <div className="flex flex-col gap-4">
      <div>
        <SubHeader
          title="Listado de Sellos"
          className="py-6 pl-6"
          actions={[
            {
              id: 'create',
              label: 'Agregar',
              variant: 'primary',
              icon: Plus,
              onClick: showCreateSealDrawer,
            },
          ]}
        />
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
        <DataTable<SealColumns, unknown>
          columns={getSealColumns(showEditSealDrawer, handleDeleteSeal)}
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

      <CreateSealDrawer
        title="Crear Sello"
        open={isCreateDrawerOpen}
        onOpenChange={setIsCreateDrawerOpen}
      />

      <EditSealDrawer
        title="Editar Sello"
        open={!!sealToEdit}
        onOpenChange={() => setSealToEdit(undefined)}
        sealDefaultValues={sealToEdit}
      />

      <ConfirmDeleteDialog
        open={!!sealToDelete}
        onOpenChange={() => setSealToDelete(null)}
        itemName={sealToDelete?.gloss}
        onConfirm={confirmDelete}
        deletedReasonPlaceholder="Ej: Sello descontinuado, error en datos..."
      />
    </div>
  )
}

export default SealListTable
