'use client'

import { 
  Accordion,
  CardHeader,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Card,
  CardContent,
  Separator,
  H2,
  H3,
} from 'ui'

import { useGetDonationBoxByIdFetcher } from '../_fetchers/use-get-donation-box.fetcher'
import { mapDonationBoxDetailsToKeyValuePairs } from '../_utils/map-donation-box-details-to-key-value-pair'
interface DonationBoxDetailsCardProps {
  donationBoxId?: string
}


export function DonationBoxDetailsCard({ donationBoxId }: DonationBoxDetailsCardProps) {
  const { data: donationBoxData } = useGetDonationBoxByIdFetcher(donationBoxId)

  return (
  <Card>
    <CardHeader>
        <div className="flex items-center justify-between">
          <H2 className="text-base font-semibold">Detalle Caja de Donación</H2>
        </div>
    </CardHeader>
    <CardContent className="p-0">
        <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
          <AccordionItem value={'item-1'}>
            <AccordionTrigger className="p-0">
              <H2 className="text-base font-semibold">Información</H2>
            </AccordionTrigger>
            <AccordionContent className="mt-5 flex flex-col gap-4 text-base">
              {mapDonationBoxDetailsToKeyValuePairs(donationBoxData)?.map((item, i) => (
                <>
                  <Separator />
                  <div key={i} className="flex flex-row">
                    <span className="w-1/4">
                      <H3 className="font-semibold text-secondary-foreground">{item.label} </H3>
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