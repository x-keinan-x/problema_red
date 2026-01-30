'use client'

import { OfferStatus } from 'domain-clean/enums'
import { Offer } from 'domain-clean/offer/offer.entity'
import { Loader2 } from 'lucide-react'
import { useState, useMemo, useTransition } from 'react'

import {
  Button,
  Card,
  CardContent,
  CardHeader,
  DataTable,
  H2,
  Separator,
  useAlertContext,
} from 'ui'

import { updateOfferStatusAction } from '../../_actions/update-offer-status.action'
import { useListPaginatedOfferItemsFetcher } from '../../_fetchers/use-list-paginated-offer-items.fetcher'
import ControlledPagination from '../../../../_components/filters/controlled/controlled-pagination'
import { getOfferItemsColumns, OfferItemData } from './offer-items-list.columns'

interface OfferDisplayProps {
  offer: Offer
  onStatusUpdate?: () => void
  centerSupplyRequestId: string
}

const DEFAULT_PAGE_SIZE = 10

export function OfferDisplay({ offer, onStatusUpdate, centerSupplyRequestId }: OfferDisplayProps) {
  const [isAcceptPending, startAcceptTransition] = useTransition()
  const [isRejectPending, startRejectTransition] = useTransition()
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  const { showSuccess, showError } = useAlertContext()

  const { data: offerItemsData, isLoading: isLoadingOfferItems } =
    useListPaginatedOfferItemsFetcher({
      offerId: offer.id,
      page,
      pageSize,
    })

  const handleAccept = () => {
    startAcceptTransition(async () => {
      const result = await updateOfferStatusAction({
        offerId: offer.id,
        centerSupplyRequestId,
        status: OfferStatus.ACCEPTED,
      })

      if (result.success) {
        showSuccess('Oferta aceptada', result.message)
        onStatusUpdate?.()
      } else {
        showError('Error al aceptar la oferta', result.message)
      }
    })
  }

  const handleReject = () => {
    startRejectTransition(async () => {
      const result = await updateOfferStatusAction({
        offerId: offer.id,
        centerSupplyRequestId,
        status: OfferStatus.CANCELLED,
      })

      if (result.success) {
        showSuccess('Oferta rechazada', result.message)
        onStatusUpdate?.()
      } else {
        showError('Error al rechazar la oferta', result.message)
      }
    })
  }

  const paginatedItems: OfferItemData[] = useMemo(() => {
    return (offerItemsData?.offerItems || []).map((item) => ({
      id: item.id,
      product: item.warehouseInventoryItem?.SKU?.internalSkuDetail?.gloss || '-',
      quantity: item.quantity,
      dueDate: item.warehouseInventoryItem?.dueDate || null,
    }))
  }, [offerItemsData])

  const columns = getOfferItemsColumns()

  return (
    <Card className="gap-5 p-5">
      <CardHeader className="gap-4 p-0">
        <div className="flex items-center gap-4">
          <H2 className="text-base font-semibold">Oferta Generada</H2>
        </div>
        <Separator />
      </CardHeader>
      <CardContent className="flex flex-col gap-5 p-0">
        {isLoadingOfferItems ? (
          <div className="flex h-40 items-center justify-center">
            <Loader2 className="size-6 animate-spin text-muted-foreground" />
          </div>
        ) : offerItemsData && offerItemsData.pagination.totalCount > 0 ? (
          <div className="space-y-4">
            <DataTable
              columns={columns}
              data={paginatedItems}
              page={page}
              pageSize={pageSize}
              total={offerItemsData.pagination.totalCount}
              loading={isLoadingOfferItems}
              hidePagination
              tableMinWidthClass="min-w-[310px]"
            />
            <ControlledPagination
              currentPage={page}
              totalCount={offerItemsData.pagination.totalCount}
              pageSize={pageSize}
              setPage={setPage}
              setPageSize={setPageSize}
              showPageSizeSelector={true}
            />
          </div>
        ) : null}

        {!isLoadingOfferItems && (
          <div className="flex h-[52px] items-center justify-end gap-3 pr-3">
            <Button
              type="button"
              variant="outline"
              onClick={handleReject}
              disabled={isRejectPending}
              loading={isRejectPending}
            >
              Rechazar
            </Button>
            <Button
              type="button"
              variant="primary"
              onClick={handleAccept}
              disabled={isAcceptPending}
              loading={isAcceptPending}
            >
              Aceptar
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
