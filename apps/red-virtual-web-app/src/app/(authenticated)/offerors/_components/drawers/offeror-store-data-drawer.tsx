'use client'

import { Home, Phone, Users, X } from 'lucide-react'
import { Fragment, useMemo } from 'react'

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerClose,
  Button,
  H1,
  NavigationTab,
  Card,
  CardContent,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  H2,
  AccordionContent,
  Separator,
  H3,
} from 'ui'

import { useOfferorStoresDetailFetcher } from '../../_fetchers/use-get-offeror-store-detail.fetcher'
import { mapOfferorStoreDetailsToForm } from '../../_utils/map-offeror-store-details-to-form'
import { mapOfferorStoreDetailsToKeyValuePair } from '../../_utils/map-offeror-store-details-to-key-value-pair'
import { EditOfferorStoreForm } from '../forms/edit-offeror-store-form'
import { OfferorStoreContactsTab } from '../offeror-store-contacts-tab'
import { UsersOfferorStoreTab } from '../users-offeror-store-tab'

type TabName = 'information' | 'contacts' | 'users'

export interface OfferorStoreDataDrawerProps {
  open: boolean
  activeTab: TabName
  onOpenChange: (open: boolean) => void
  onTabChange: (tab: TabName) => void
  offerorStoreId: string
}

export function OfferorStoreDataDrawer({
  open,
  activeTab,
  onOpenChange,
  onTabChange,
  offerorStoreId,
}: OfferorStoreDataDrawerProps) {
  const { data: offerorStoreDetails, refetch: refetchOfferorStoreDetails } =
    useOfferorStoresDetailFetcher(offerorStoreId)

  const existingData = useMemo(
    () => mapOfferorStoreDetailsToForm(offerorStoreDetails),
    [offerorStoreDetails],
  )

  const tabs = [
    {
      value: 'information',
      label: 'Información General',
      content: (
        <EditOfferorStoreForm
          key={offerorStoreId}
          onOpenChange={() => onTabChange('information')}
          id={offerorStoreId}
          onEditComplete={refetchOfferorStoreDetails}
          existingData={existingData}
        />
      ),
    },
    {
      value: 'contacts',
      label: 'Contactos',
      content: <OfferorStoreContactsTab offerorStoreId={offerorStoreId} />,
    },
    {
      value: 'users',
      label: 'Usuarios',
      content: <UsersOfferorStoreTab offerorStoreId={offerorStoreId} />,
    },
  ]

  const tabHeader = {
    information: { Icon: Home, title: 'Información General' },
    contacts: { Icon: Phone, title: 'Ficha contacto local' },
    users: { Icon: Users, title: 'Ficha Usuarios local' },
  }

  const { Icon, title } = tabHeader[activeTab || 'information']

  const handleTabChange = (value: string) => {
    if (value === 'information' || value === 'contacts' || value === 'users') {
      onTabChange(value)
    }
  }

  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <Icon size={20} />
              <H1 className="text-lg font-semibold">{title}</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <NavigationTab
          tabs={tabs}
          defaultValue={activeTab || 'information'}
          value={activeTab}
          onValueChange={handleTabChange}
        />
        <Card className="gap-5 p-5">
          <CardContent>
            <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
              <AccordionItem value={'item-1'}>
                <AccordionTrigger className="p-0">
                  <H2 className="text-base font-semibold">Información</H2>
                </AccordionTrigger>
                <AccordionContent className="mt-5 flex flex-col gap-4 text-balance">
                  {mapOfferorStoreDetailsToKeyValuePair(offerorStoreDetails)?.map((item) => (
                    <Fragment key={item.label}>
                      <Separator />
                      <div className="flex flex-row">
                        <span className="w-1/4">
                          <H3 className="font-semibold text-secondary-foreground">{item.label}</H3>
                        </span>
                        <H3 className="font-normal">{item.value}</H3>
                      </div>
                    </Fragment>
                  ))}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>
      </DrawerContent>
    </Drawer>
  )
}
