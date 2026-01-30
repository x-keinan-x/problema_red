'use client'

import { Clock, X } from 'lucide-react'
import React, { useState, useMemo } from 'react'
import {
  offerorStatusTranslation,
  offerorTypeTranslation,
  communeTranslation,
  regionTranslation,
  distributionChannelTranslation,
} from 'translations/enums'
import {
  offerorFieldTranslation,
} from 'translations/fields'

import { Drawer, DrawerContent, DrawerHeader, DrawerClose, Button, H1, H2, HistoryTimeline, HistoryTimelineEntry, Separator } from 'ui'

import { useOfferorHistoryFetcher } from '../../_fetchers/get-offeror-history.fetcher'
import ControlledPagination from '../../../_components/filters/controlled/controlled-pagination'
import { ControlledSearchFilter } from '../../../_components/filters/controlled/controlled-search-filter'
import { mapEntityHistoryToDisplayData } from '../../../_utils/map-entity-history-to-display-data'

interface OfferorHistoryDrawerProps {
  title: string
  open: boolean
  onOpenChange: (open: boolean) => void
  offerorId: string
  offerorName?: string
}

export const OfferorHistoryDrawer: React.FC<OfferorHistoryDrawerProps> = ({
  title,
  open,
  onOpenChange,
  offerorId,
  offerorName,
}) => {
  const [page, setPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')
  const pageSize = 10

  const { data: historyData, isLoading } = useOfferorHistoryFetcher(offerorId, page, pageSize)

  const mappedEntries = useMemo(() => 
    mapEntityHistoryToDisplayData({
      historyRecords: historyData?.historyRecords || [],
      fieldTranslations: offerorFieldTranslation,
      enumTranslations: {
        'status': offerorStatusTranslation,
        'type': offerorTypeTranslation,
        'commune': communeTranslation,
        'region': regionTranslation,
        'distributionChannels': distributionChannelTranslation,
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

  const timelineEntries: HistoryTimelineEntry[] = useMemo(() => 
    filteredEntries.map(item => ({
      id: item.id,
      timestamp: item.timestamp,
      description: item.description,
      user: item.user
    })),
    [filteredEntries]
  )

  const emptyMessage = searchTerm ? 'No se encontraron resultados' : 'No hay historial disponible'

  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="gap-4 rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <Clock size={20} />
              <H1 className="text-lg font-semibold">{title}</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
          <H2 className="text-sm text-gray-500">
            Historial de cambios - Oferente: {offerorName || 'Cargando...'}
          </H2>
        </DrawerHeader>

        <div className="flex flex-col gap-4">
          <Separator />
          
          <ControlledSearchFilter
            placeholder="Buscar..."
            searchState={searchTerm}
            setSearchState={setSearchTerm}
          />

          <div className="flex max-h-[calc(100vh-250px)] flex-col gap-4 overflow-y-auto">
            <HistoryTimeline
              entries={timelineEntries}
              loading={isLoading}
              emptyMessage={emptyMessage}
            />
            {historyData && historyData.totalCount > 0 && (
              <ControlledPagination
                currentPage={page}
                totalCount={historyData.totalCount}
                pageSize={pageSize}
                setPage={setPage}
              />
            )}
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
