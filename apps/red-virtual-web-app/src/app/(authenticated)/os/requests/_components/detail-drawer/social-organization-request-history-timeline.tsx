'use client'

import { HistoryTimeline, HistoryTimelineEntry } from 'ui'

import ControlledPagination from '../../../../_components/filters/controlled/controlled-pagination'

interface SocialOrganizationRequestHistoryTimelineProps {
  entries: HistoryTimelineEntry[]
  loading?: boolean
  className?: string
  currentPage: number
  totalCount: number
  pageSize: number
  setPage: React.Dispatch<React.SetStateAction<number>>
  emptyMessage?: string
}

export function SocialOrganizationRequestHistoryTimeline({
  entries,
  loading = false,
  className,
  currentPage,
  totalCount,
  pageSize,
  setPage,
  emptyMessage
}: SocialOrganizationRequestHistoryTimelineProps) {
  return (
    <div className="flex flex-col gap-4">
      <HistoryTimeline
        entries={entries}
        loading={loading}
        className={className}
        emptyMessage={emptyMessage}
      />
      {totalCount > 0 && (
        <ControlledPagination
          currentPage={currentPage}
          totalCount={totalCount}
          pageSize={pageSize}
          setPage={setPage}
        />
      )}
    </div>
  )
}
