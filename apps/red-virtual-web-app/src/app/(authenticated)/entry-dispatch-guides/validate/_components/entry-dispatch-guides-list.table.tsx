'use client'

import { EntryDispatchGuideStatus } from 'domain-clean/enums'
import { useRouter } from 'next/navigation'
import React, { FC, useEffect, useState } from 'react'
import { ColumnFilter } from 'src/app/(authenticated)/_components/filters/column-filter'
import { DropDownFilter } from 'src/app/(authenticated)/_components/filters/dropdown-filter'
import { SearchBar } from 'src/app/(authenticated)/_components/filters/search-filter'
import { booleanToText } from 'translations'

import {
  DataTable,
  mapColumns,
  SubHeader,
  useFilters,
  NavigationTab,
  useAlertContext,
  ConfirmDeleteDialog,
} from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { useGetValidateEntryDispatchGuideStatsFetcher } from '../_fetchers/use-get-validate-entry-dispatch-guide-stats'
import { approveEntryDispatchGuideAction } from '../../_actions/approve-entry-dispatch-guide.action'
import { updateEntryDispatchGuideAction } from '../../_actions/update-entry-dispatch-guide.action'
import { useGetEntryDispatchGuideById } from '../../_fetchers/use-get-entry-dispatch-guide.fetcher'
import { mapEntryDispatchGuideDetailsToKeyValuePair } from '../../_utils/map-entry-dispatch-guide-details-to-key-value-pair'
import { DetailEntryDispatchGuideDrawer } from './drawers/detail-entry-disptach-guide-drawer'
import { LinkReissuedEntryDispatchGuideDrawer } from './drawers/link-reissued-entry-dispatch-guide-drawer'
import { EntryDispatchGuideStats } from './entry-dispatch-guide-stats'
import {
  EntryDispatchGuideColumns,
  getEntryDispatchGuideColumns,
} from './entry-dispatch-guides-list.columns'

interface EntryDispatchGuideListTableProps {
  data: EntryDispatchGuideColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const EntryDispatchGuideListTable: FC<EntryDispatchGuideListTableProps> = ({
  data,
  pagination,
}) => {
  const [entryDispatchGuideId, setEntryDispatchGuideId] = useState<string>()
  const [detailDrawerOpen, setDetailDrawerOpen] = useState(false)
  const [linkDrawerOpen, setLinkDrawerOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isStatusEditable, setIsStatusEditable] = useState(false)
  const [isLinkable, setIsLinkable] = useState(false)
  const [guideToReject, setGuideToReject] = useState<string>()

  const router = useRouter()
  const { showError, showSuccess } = useAlertContext()

  const { getFilter, setFilters } = useFilters()
  const mappedColumns = mapColumns(getEntryDispatchGuideColumns())

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  const booleanOptions = [
    { id: 'true', value: booleanToText(true) },
    { id: 'false', value: booleanToText(false) },
  ]

  const { data: entryDispatchGuide, isLoading } = useGetEntryDispatchGuideById(entryDispatchGuideId)
  const { data: entryDispatchGuideStats } = useGetValidateEntryDispatchGuideStatsFetcher()

  function showDetailEntryDispatchGuideDrawer(id: string) {
    setDetailDrawerOpen(true)
    setEntryDispatchGuideId(id)
  }

  function showLinkReissuedEntryDispatchGuideDrawer(id: string) {
    setLinkDrawerOpen(true)
    setEntryDispatchGuideId(id)
  }

  useEffect(() => {
    setFilters({ status: EntryDispatchGuideStatus.PENDING_VALIDATION })
    setIsStatusEditable(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const tabs = [
    {
      value: 'pendingValidation',
      label: 'Por Validar',
      onClick: () => {
        setFilters({ status: EntryDispatchGuideStatus.PENDING_VALIDATION })
        setIsStatusEditable(true)
        setIsLinkable(false)
      },
    },
    {
      value: 'rejected',
      label: 'Rechazada',
      onClick: () => {
        setFilters({ status: EntryDispatchGuideStatus.REJECTED })
        setIsStatusEditable(false)
        setIsLinkable(false)
      },
    },
    {
      value: 'approved',
      label: 'Aprobadas',
      onClick: () => {
        setFilters({
          status: `${EntryDispatchGuideStatus.APPROVED_AND_CLOSED},${EntryDispatchGuideStatus.REISSUED}`,
        })
        setIsStatusEditable(false)
        setIsLinkable(true)
      },
    },
  ]

  const changeEntryDispatchGuideStatus = async (
    id: string,
    status: EntryDispatchGuideStatus,
    rejectedReason?: string,
  ) => {
    setIsSubmitting(true)
    try {
      const { success, message } = await updateEntryDispatchGuideAction({
        id,
        status,
        rejectedReason,
      })
      if (!success) {
        showError(message)

        return
      }
      showSuccess(`Guía de despacho ${rejectedReason ? 'rechazada' : 'aprobada'}`)
      router.refresh()
    } finally {
      setIsSubmitting(false)
    }
  }

  const approveEntryDispatchGuideStatus = async (id: string) => {
    setIsSubmitting(true)
    try {
      const { success, message } = await approveEntryDispatchGuideAction(id)
      if (!success) {
        showError(message)

        return
      }
      showSuccess('Guía de despacho aprobada')
      router.refresh()
    } finally {
      setIsSubmitting(false)
    }
  }

  const approveEntryDispatchGuide = async (id: string) => {
    approveEntryDispatchGuideStatus(id)
  }

  const rejectEntryDispatchGuide = async (id: string, rejectedReason: string) => {
    changeEntryDispatchGuideStatus(id, EntryDispatchGuideStatus.REJECTED, rejectedReason)
  }

  const handleConfirmRejectEntryDispatchGuide = async (id: string) => {
    setGuideToReject(id)
  }

  async function confirmReject(rejectedReason?: string) {
    if (!guideToReject) return

    await changeEntryDispatchGuideStatus(
      guideToReject,
      EntryDispatchGuideStatus.REJECTED,
      rejectedReason,
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <SubHeader title="Listado de Guías de Despacho de Entrada" />
        </div>
      </div>
      <div className="flex flex-col gap-5">
        <NavigationTab tabs={tabs} />
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap gap-2">
            <SearchBar className="w-[240px]" />
            <DropDownFilter
              title="Requiere Reemisión"
              dropDownValues={booleanOptions}
              filterName="requiresReissue"
              singleSelect
            />
            <DropDownFilter
              title="Requiere Certificado"
              dropDownValues={booleanOptions}
              filterName="requiresOfferorCertificate"
              singleSelect
            />
          </div>
          <div className="flex justify-end lg:justify-start">
            <ColumnFilter columns={mappedColumns} />
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <DataTable<EntryDispatchGuideColumns, unknown>
          columns={getEntryDispatchGuideColumns(
            isStatusEditable,
            isLinkable,
            showDetailEntryDispatchGuideDrawer,
            showLinkReissuedEntryDispatchGuideDrawer,
            approveEntryDispatchGuide,
            handleConfirmRejectEntryDispatchGuide,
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

      <EntryDispatchGuideStats stats={entryDispatchGuideStats} />

      <DetailEntryDispatchGuideDrawer
        entryDispatchGuideData={mapEntryDispatchGuideDetailsToKeyValuePair(entryDispatchGuide)}
        title="Ver detalles guía Despacho"
        open={detailDrawerOpen}
        onOpenChange={setDetailDrawerOpen}
        isLoading={isLoading}
        entryDispatchGuide={entryDispatchGuide}
        approveGuideFunction={approveEntryDispatchGuide}
        rejectGuideFunction={rejectEntryDispatchGuide}
        isButtonLoading={isSubmitting}
        isStatusEditable={isStatusEditable}
      />

      <LinkReissuedEntryDispatchGuideDrawer
        title="Reemisión de Guía de Despacho"
        open={linkDrawerOpen}
        onOpenChange={setLinkDrawerOpen}
        entryDispatchGuide={entryDispatchGuide}
      />

      <ConfirmDeleteDialog
        open={!!guideToReject}
        onOpenChange={() => setGuideToReject(undefined)}
        onConfirm={confirmReject}
        deletedReasonPlaceholder="Ej: Errores en la guía, falta de ítems, etc..."
        description="Al aceptar estás rechazando la guía de despacho"
        confirmButtonText="Rechazar"
        inputLabel="Razón de rechazo (obligatorio)"
        requireDeletedReason
      />
    </div>
  )
}

export default EntryDispatchGuideListTable
