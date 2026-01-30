'use client'

import { useOfferorStoreUsersFetcher } from '../_fetchers/use-get-offeror-store-users-list.fetcher'
import { CreateOfferorStoreUserForm } from './forms/create-offeror-store-user-form'
import { OfferorDataTab } from './offeror-data-tab'
import {
  getOfferorStoreUsersListColumns,
  getUsersAccordionData,
} from './offeror-store-users-list.columns'

interface UsersOfferorStoreTabProps {
  offerorStoreId: string
}

export function UsersOfferorStoreTab({ offerorStoreId }: UsersOfferorStoreTabProps) {
  const useFetcherWrapper = (id: string) => {
    const result = useOfferorStoreUsersFetcher(id)

    return {
      data: result.data?.map((d) => d.user).filter((u) => u !== null),
      isLoading: result.isLoading,
      refetch: result.refetch,
    }
  }

  return (
    <OfferorDataTab
      listText="Listado de Usuarios"
      fetcher={useFetcherWrapper}
      offerorId={offerorStoreId}
      mapData={(d) => d}
      getDataListColumns={getOfferorStoreUsersListColumns}
      getDataAccordionData={getUsersAccordionData}
      CreateOfferorDataForm={CreateOfferorStoreUserForm}
    />
  )
}
