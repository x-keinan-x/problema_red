'use client'

import { useState } from 'react'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Card,
  CardContent,
  CardHeader,
  H2,
  StatBadgesRow,
  StatItem,
} from 'ui'

import RequiresSelectionHistoryListTable from './requires-selection-item-history-list.table'

interface RequiresSelectionItemHistoryCardProps {
  items: StatItem[]
  requiresSelectionItemId?: string
}

export function RequiresSelectionItemHistoryCard({
  items,
  requiresSelectionItemId,
}: RequiresSelectionItemHistoryCardProps) {
  const [openItem, setOpenItem] = useState<string | null>(null)
  const isHistoryAccordionOpen = openItem === 'history-card'

  return (
    <Card className="gap-5 p-5">
      <Accordion
        type="single"
        collapsible
        value={openItem ?? undefined}
        onValueChange={setOpenItem}
      >
        <AccordionItem value="history-card">
          <AccordionTrigger className="p-0">
            <CardHeader className="p-0">
              <div className="flex flex-col gap-5">
                <H2 className="text-base font-semibold">Historial Ajustes</H2>
                <StatBadgesRow items={items} />
              </div>
            </CardHeader>
          </AccordionTrigger>
          <AccordionContent className="mt-5 flex flex-col gap-4 text-balance">
            <CardContent>
              {isHistoryAccordionOpen && (
                <RequiresSelectionHistoryListTable
                  requiresSelectionItemId={requiresSelectionItemId}
                />
              )}
            </CardContent>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </Card>
  )
}
