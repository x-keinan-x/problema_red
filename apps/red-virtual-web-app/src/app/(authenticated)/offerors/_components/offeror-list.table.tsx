'use client'

import { ExportToExcelButton } from '@shared-components/export-to-excel-button'
import { useQueryClient } from '@tanstack/react-query'
import { ExportableEntity, OfferorStatus } from 'domain-clean/enums'
import { Plus } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React, { FC } from 'react'
import { distributionChannelTranslation, offerorStatusTranslation } from 'translations'

import {
  Button,
  ConfirmInactivateDialog,
  DataTable,
  mapColumns,
  SubHeader,
  useAlertContext,
  useFilters,
} from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { inactivateOfferorAction } from '../_actions/inactivate-offeror.action'
import { useOfferorDetailFetcher } from '../_fetchers/use-get-offeror-detail.fetcher'
import { mapOfferorDetailsToForm } from '../_utils/map-offeror-details-to-form'
import { mapOfferorDetailsToKeyValuePair } from '../_utils/map-offeror-details-to-key-value-pair'
import { ColumnFilter } from '../../_components/filters/column-filter'
import { DropDownFilter } from '../../_components/filters/dropdown-filter'
import { LocationFilters } from '../../_components/filters/location-filters'
import { SearchBar } from '../../_components/filters/search-filter'
import { CreateOfferorDrawer } from './drawers/create-offeror-drawer'
import { EditOfferorDrawer } from './drawers/edit-offeror-drawer'
import { ContactsOfferorDrawer } from './drawers/offeror-contacts-drawer'
import { OfferorHistoryDrawer } from './drawers/offeror-history-drawer'
import { OfferorInteractionsDrawer } from './drawers/offeror-interactions-drawer'
import { StoresOfferorDrawer } from './drawers/stores-offeror-drawer'
import { UsersOfferorDrawer } from './drawers/users-offeror-drawer'
import { getOfferorColumns, OfferorColumns } from './offeror-list.columns'

interface OfferorListTableProps {
  data: OfferorColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const OfferorListTable: FC<OfferorListTableProps> = ({ data, pagination }) => {
  const [isCreateDrawerOpen, setIsCreateDrawerOpen] = React.useState<boolean>(false)
  const [isEditDrawerOpen, setIsEditDrawerOpen] = React.useState<boolean>(false)
  const [isStoresDrawerOpen, setIsStoresDrawerOpen] = React.useState<boolean>(false)
  const [isHistoryDrawerOpen, setIsHistoryDrawerOpen] = React.useState<boolean>(false)
  const [isContactsDrawerOpen, setIsContactsDrawerOpen] = React.useState<boolean>(false)
  const [isUsersDrawerOpen, setIsUsersDrawerOpen] = React.useState<boolean>(false)
  const [isInteractionsDrawerOpen, setIsInteractionsDrawerOpen] = React.useState<boolean>(false)
  const [offerorToDelete, setOfferorToDelete] = React.useState<OfferorColumns | null>(null)
  const { showSuccess, showError } = useAlertContext()
  const router = useRouter()

  const [offerorId, setOfferorId] = React.useState<string>('')

  const distributionChannels = Object.entries(distributionChannelTranslation).map(
    ([id, value]) => ({
      id,
      value: value as string,
    }),
  )

  const statusOptions = Object.values(OfferorStatus).map((status) => ({
    id: status,
    value: offerorStatusTranslation[status],
  }))

  function showCreateOfferorDrawer() {
    setIsCreateDrawerOpen(true)
  }

  function showEditOfferorDrawer(id: string) {
    setOfferorId(id)
    setIsEditDrawerOpen(true)
  }

  function showStoresOfferorDrawer(id: string) {
    setOfferorId(id)
    setIsStoresDrawerOpen(true)
  }

  function showHistoryOfferorDrawer(id: string) {
    setOfferorId(id)
    setIsHistoryDrawerOpen(true)
  }

  function showInteractionsOfferorDrawer(id: string) {
    setOfferorId(id)
    setIsInteractionsDrawerOpen(true)
  }

  function showContactsOfferorDrawer(id: string) {
    setOfferorId(id)
    setIsContactsDrawerOpen(true)
  }

  function showUsersOfferorDrawer(id: string) {
    setOfferorId(id)
    setIsUsersDrawerOpen(true)
  }

  function handleDeleteOfferor(offerorId: string) {
    const offeror = data.find((p) => p.id === offerorId)
    if (!offeror) return
    setOfferorToDelete(offeror)
  }

  async function confirmDelete(deletedReason?: string) {
    if (!offerorToDelete) return

    const result = await inactivateOfferorAction(offerorToDelete.id, deletedReason)

    if (result.success) {
      showSuccess('Oferente inactivado', result.message)
      setOfferorToDelete(null)
      // Refresh this offeror’s store list
      await queryClient.invalidateQueries({
        queryKey: ['list-stores'],
        exact: false,
      })
      router.refresh()
    } else {
      showError('Error al inactivar oferente', result.message)
    }
  }

  const { getFilter } = useFilters()
  const mappedColumns = mapColumns(
    getOfferorColumns(
      showEditOfferorDrawer,
      showStoresOfferorDrawer,
      showContactsOfferorDrawer,
      showUsersOfferorDrawer,
      showHistoryOfferorDrawer,
      showInteractionsOfferorDrawer,
      handleDeleteOfferor,
    ),
  )

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  const queryClient = useQueryClient()
  const {
    data: offerorDetails,
    isLoading,
    refetch: refetchOfferorDetails,
  } = useOfferorDetailFetcher(offerorId)

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <SubHeader title="Listado de Oferentes" />
          <div className="flex gap-2">
            <ExportToExcelButton entity={ExportableEntity.OFFERORS} />
            <Button variant="primary" icon={<Plus />} onClick={showCreateOfferorDrawer}>
              Agregar
            </Button>
          </div>
        </div>
      </div>
      <div className="flex flex-row items-end justify-between">
        <div className="flex flex-row gap-2">
          <SearchBar className="w-[300px]" />
          <DropDownFilter
            title="Canal"
            dropDownValues={distributionChannels}
            filterName="distributionChannels"
          />
          <DropDownFilter title="Estado" dropDownValues={statusOptions} filterName="status" />
          <LocationFilters />
        </div>
        <ColumnFilter columns={mappedColumns} />
      </div>
      <DataTable<OfferorColumns, unknown>
        columns={getOfferorColumns(
          showEditOfferorDrawer,
          showStoresOfferorDrawer,
          showContactsOfferorDrawer,
          showUsersOfferorDrawer,
          showHistoryOfferorDrawer,
          showInteractionsOfferorDrawer,
          handleDeleteOfferor,
        )}
        data={data}
        page={pagination.currentPage}
        pageSize={pagination.pageSize}
        total={pagination.totalCount / Math.max(pagination.pageSize, 1)}
        loading={false}
        hiddenColumns={hiddenCols}
        hidePagination
      />
      <CustomPagination {...pagination} />
      <CreateOfferorDrawer
        title="Crear Oferente"
        open={isCreateDrawerOpen}
        onOpenChange={setIsCreateDrawerOpen}
      />
      <EditOfferorDrawer
        title="Editar Oferente"
        open={isEditDrawerOpen}
        onOpenChange={setIsEditDrawerOpen}
        loading={isLoading}
        id={offerorId}
        onEditComplete={refetchOfferorDetails}
        existingData={mapOfferorDetailsToForm(offerorDetails)}
      />
      <StoresOfferorDrawer
        title="Locales Oferente"
        open={isStoresDrawerOpen}
        onOpenChange={setIsStoresDrawerOpen}
        offerorId={offerorId}
        offerorData={mapOfferorDetailsToKeyValuePair(offerorDetails)}
      />
      <ContactsOfferorDrawer
        title="Contactos"
        open={isContactsDrawerOpen}
        onOpenChange={setIsContactsDrawerOpen}
        offerorId={offerorId}
      />
      <UsersOfferorDrawer
        title="Usuarios"
        open={isUsersDrawerOpen}
        onOpenChange={setIsUsersDrawerOpen}
        offerorId={offerorId}
      />
      <OfferorHistoryDrawer
        title="Histórico"
        open={isHistoryDrawerOpen}
        onOpenChange={setIsHistoryDrawerOpen}
        offerorId={offerorId}
        offerorName={offerorDetails?.name}
      />
      <OfferorInteractionsDrawer
        title="Interacciones"
        open={isInteractionsDrawerOpen}
        onOpenChange={setIsInteractionsDrawerOpen}
        offerorId={offerorId}
        offerorName={offerorDetails?.name}
      />
      <ConfirmInactivateDialog
        open={!!offerorToDelete}
        onOpenChange={() => setOfferorToDelete(null)}
        itemName={offerorToDelete?.name}
        onConfirm={confirmDelete}
        inactivatedReasonPlaceholder="Ej: Oferente ya no activo, error en datos..."
      />
    </div>
  )
}

export default OfferorListTable
