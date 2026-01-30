'use client'

import { Loader2 } from 'lucide-react'

import { Card, CardContent } from './card'
import { H3, P } from './typography'

export interface HistoryTimelineEntry {
  id: string
  timestamp: string
  description: string
  user: string
}

interface HistoryTimelineProps {
  entries: HistoryTimelineEntry[]
  loading?: boolean
  className?: string
  emptyMessage?: string
}

export function HistoryTimeline({
  entries,
  loading = false,
  className,
  emptyMessage = 'No hay registros de historial'
}: HistoryTimelineProps) {
  if (loading) {
    return (
      <div className={`flex h-40 items-center justify-center ${className}`}>
        <Loader2 className="size-4 animate-spin" />
      </div>
    )
  }

  return (
    <Card className="gap-5 p-2">
      {entries.length === 0 ? (
        <div className="flex h-20 items-center justify-center">
          <H3 className="font-normal">{emptyMessage}</H3>
        </div>
      ) : (
        <CardContent className="p-0">
          <div className="divide-y">
            {entries.map((entry) => (
              <div key={entry.id} className="p-4">
                <div className="flex flex-row items-start justify-between gap-4">
                  <div className="flex-1">
                    <H3 className="mb-1 text-sm font-semibold text-gray-900">
                      {entry.timestamp}
                    </H3>
                    <P className="text-sm text-gray-500">
                      {entry.description}
                    </P>
                  </div>
                  <div className="shrink-0">
                    <P className="text-right text-sm text-gray-500">
                      {entry.user}
                    </P>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      )}
    </Card>
  )
}
