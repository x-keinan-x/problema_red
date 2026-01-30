'use client'

import { useState, useMemo } from 'react'
import { 
  socialOrganizationRequestStatusTranslation,
  socialOrganizationTypeTranslation,
  socialOrganizationActivityTypeTranslation,
  beneficiariesRangeTranslation,
  communeTranslation,
  regionTranslation,
  applicantRelationWithOSTranslation,
  socialOrganizationRequestRejectionReasonTranslation,
} from 'translations/enums'
import {
  socialOrganizationRequestFieldTranslation,
} from 'translations/fields'

import { H1, Separator } from 'ui'

import { useSocialOrganizationRequestHistoryFetcher } from '../../_fetchers/get-social-organization-request-history.fetcher'
import { ControlledSearchFilter } from '../../../../_components/filters/controlled/controlled-search-filter'
import { mapEntityHistoryToDisplayData } from '../../../../_utils/map-entity-history-to-display-data'
import { SocialOrganizationRequestHistoryTimeline } from './social-organization-request-history-timeline'

interface SocialOrganizationRequestsDetailHistoryProps {
  requestId: string
  loading?: boolean
}

export function SocialOrganizationRequestsDetailHistory({
  requestId,
  loading = false
}: SocialOrganizationRequestsDetailHistoryProps) {
  const [page, setPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')
  const pageSize = 10
  
  const { data: historyData, isLoading: isLoadingHistory } = useSocialOrganizationRequestHistoryFetcher(
    requestId,
    page,
    pageSize
  )

  const mappedEntries = useMemo(() => 
    mapEntityHistoryToDisplayData({
      historyRecords: historyData?.historyRecords || [],
      fieldTranslations: socialOrganizationRequestFieldTranslation,
      enumTranslations: {
        'status': socialOrganizationRequestStatusTranslation,
        'socialOrganizationType': socialOrganizationTypeTranslation,
        'socialOrganizationActivityType': socialOrganizationActivityTypeTranslation,
        'beneficiariesRange': beneficiariesRangeTranslation,
        'socialOrganizationCommune': communeTranslation,
        'socialOrganizationRegion': regionTranslation,
        'applicantRelationWithOS': applicantRelationWithOSTranslation,
        'rejectionReason': socialOrganizationRequestRejectionReasonTranslation,
        'operatingCommunes': communeTranslation,
      }
    }),
    [historyData?.historyRecords]
  )

  const filteredEntries = useMemo(() => 
    mappedEntries.filter(entry =>
      entry.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.user.toLowerCase().includes(searchTerm.toLowerCase())
    ),
    [mappedEntries, searchTerm]
  )

  const emptyMessage = searchTerm ? 'No se encontraron resultados' : 'No hay historial disponible'

  return (
    <div className="flex flex-col gap-4">
      <H1 className="text-lg font-semibold">Historial de Modificaciones</H1>
      <Separator />
      
      <ControlledSearchFilter
        placeholder="Buscar..."
        searchState={searchTerm}
        setSearchState={setSearchTerm}
      />

      <SocialOrganizationRequestHistoryTimeline
        entries={filteredEntries}
        loading={loading || isLoadingHistory}
        currentPage={page}
        totalCount={historyData?.totalCount || 0}
        pageSize={pageSize}
        setPage={setPage}
        emptyMessage={emptyMessage}
      />
    </div>
  )
}
