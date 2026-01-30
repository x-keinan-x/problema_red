import { softDeleteOfferorStoreContactAction } from '../_actions/soft-delete-offeror-store-contact.action'
import { useOfferorStoreContactsFetcher } from '../_fetchers/use-get-offeror-store-contacts-list.fetcher'
import { CreateOfferorStoreContactForm } from './forms/create-offeror-store-contact-form'
import { OfferorDataTab } from './offeror-data-tab'
import {
  getContactFullName,
  getContactsAccordionData,
  getOfferorStoreContactsListColumns,
} from './offeror-store-contacts-list.columns'

interface OfferorStoreContactsTabProps {
  offerorStoreId: string
}

export const OfferorStoreContactsTab = ({ offerorStoreId }: OfferorStoreContactsTabProps) => {
  return (
    <OfferorDataTab
      listText="Listado de Contactos"
      fetcher={useOfferorStoreContactsFetcher}
      offerorId={offerorStoreId}
      mapData={(d) => ({
        ...d,
        fullName: getContactFullName(d),
      })}
      getDataListColumns={getOfferorStoreContactsListColumns}
      getDataAccordionData={getContactsAccordionData}
      CreateOfferorDataForm={CreateOfferorStoreContactForm}
      deleteItemProps={{
        deleteItemAction: softDeleteOfferorStoreContactAction,
        getItemId: (item) => item.id,
        getItemName: getContactFullName,
      }}
    />
  )
}
