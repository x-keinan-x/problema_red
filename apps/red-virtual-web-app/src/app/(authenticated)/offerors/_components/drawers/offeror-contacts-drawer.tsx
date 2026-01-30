'use client'
import { Phone } from 'lucide-react'

import { useOfferorContactsFetcher } from '../../_fetchers/use-get-offeror-contacts-list.fetcher'
import { CreateOfferorContactForm } from '../forms/create-offeror-contact-form'
import {
  getContactFullName,
  getContactsAccordionData,
  getOfferorContactsListColumns,
} from '../offeror-contacts-list.columns'
import { OfferorDataDrawer } from './offeror-data-drawer'

interface ContactsOfferorDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  offerorId: string
}

export function ContactsOfferorDrawer({
  title,
  open,
  onOpenChange,
  offerorId,
}: ContactsOfferorDrawerProps) {
  return (
    <OfferorDataDrawer
      title={title}
      listText="Listado de Contactos"
      icon={<Phone size={20} />}
      open={open}
      onOpenChange={onOpenChange}
      fetcher={useOfferorContactsFetcher}
      parentItemId={offerorId}
      mapData={(d) => ({
        ...d,
        fullName: getContactFullName(d),
      })}
      getDataListColumns={getOfferorContactsListColumns}
      getDataAccordionData={getContactsAccordionData}
      CreateOfferorDataForm={CreateOfferorContactForm}
    />
  )
}
