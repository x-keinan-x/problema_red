'use client'

import { OfferStatus } from 'domain-clean/enums'
import { Loader2 } from 'lucide-react'
import { useMemo } from 'react'

import { AccordionDataTable } from 'ui'

import { useListSimulationOffersFetcher } from '../_fetchers/use-list-simulation-offers.fetcher'
import { OfferItemsTable } from './offer-items-table'
import { getSimulationOffersColumns, SimulationOffersColumns } from './simulation-offers.columns'

interface SimulationOffersTableProps {
  simulationId: string
}

export function SimulationOffersTable({ simulationId }: SimulationOffersTableProps) {
  const { data: simulationOffers, isLoading } = useListSimulationOffersFetcher({
    simulationId,
  })

  const columns = useMemo(() => getSimulationOffersColumns(), [])

  const mappedSimulationOffers: SimulationOffersColumns[] = useMemo(
    () =>
      simulationOffers?.map((so) => ({
        id: so.id,
        offerId: so.offerId,
        centerName: so.center?.name ?? '-',
        createdAt: so.createdAt,
        itemsCount: so.offer?.offerItems?.length ?? 0,
        status: so.offer?.status ?? OfferStatus.PENDING,
      })) ?? [],
    [simulationOffers],
  )

  if (isLoading) {
    return (
      <div className="flex h-40 items-center justify-center">
        <Loader2 className="size-6 animate-spin text-gray-500" />
      </div>
    )
  }

  return (
    <AccordionDataTable
      columns={columns}
      data={mappedSimulationOffers}
      page={1}
      pageSize={mappedSimulationOffers.length}
      total={mappedSimulationOffers.length}
      loading={isLoading}
      hidePagination
      renderAccordionContent={(row) => (
        <OfferItemsTable key={`offer-items-${row.offerId}`} offerId={row.offerId} />
      )}
      isEditable={false}
    />
  )
}
