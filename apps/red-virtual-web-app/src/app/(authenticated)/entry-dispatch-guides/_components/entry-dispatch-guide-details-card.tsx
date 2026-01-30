'use client'

import {
  Card,
  CardContent,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  H2,
  AccordionContent,
  Separator,
  H3,
  KeyValuePair,
} from 'ui'

interface EntryDispatchGuideDetailsCardProps {
  entryDispatchGuideData?: KeyValuePair[]
}

export function EntryDispatchGuideDetailsCard({
  entryDispatchGuideData,
}: EntryDispatchGuideDetailsCardProps) {
  return (
    <Card className="gap-5 p-5">
      <CardContent>
        <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
          <AccordionItem value={'item-1'}>
            <AccordionTrigger className="p-0">
              <H2 className="text-base font-semibold">Información</H2>
            </AccordionTrigger>
            <AccordionContent className="mt-5 flex flex-col gap-4 text-balance">
              {entryDispatchGuideData?.map((item, i) => (
                <>
                  <Separator />
                  <div key={i} className="flex flex-row">
                    <span className="w-1/4">
                      <H3 className="font-semibold text-secondary-foreground">{item.label}</H3>
                    </span>
                    <H3 className="font-normal">{item.value}</H3>
                  </div>
                </>
              ))}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  )
}
