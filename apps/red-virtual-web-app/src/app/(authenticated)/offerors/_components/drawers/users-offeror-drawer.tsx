'use client'

import { Phone } from 'lucide-react'

import { useOfferorUsersFetcher } from '../../_fetchers/use-get-offeror-users-list.fetcher'
import { CreateOfferorUserForm } from '../forms/create-offeror-user-form'
import { getOfferorUsersListColumns, getUsersAccordionData } from '../offeror-users-list.columns'
import { OfferorDataDrawer } from './offeror-data-drawer'

interface UsersOfferorDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  offerorId: string
}

export function UsersOfferorDrawer({
  title,
  open,
  onOpenChange,
  offerorId,
}: UsersOfferorDrawerProps) {
  const useFetcherWrapper = (id: string) => {
    const result = useOfferorUsersFetcher(id)

    return {
      data: result.data?.map((d) => d.user).filter((u) => u !== null),
      isLoading: result.isLoading,
      refetch: result.refetch,
    }
  }

  return (
    <OfferorDataDrawer
      title={title}
      listText="Listado de Usuarios"
      icon={<Phone size={20} />}
      open={open}
      onOpenChange={onOpenChange}
      fetcher={useFetcherWrapper}
      parentItemId={offerorId}
      mapData={(d) => d}
      getDataListColumns={getOfferorUsersListColumns}
      getDataAccordionData={getUsersAccordionData}
      CreateOfferorDataForm={CreateOfferorUserForm}
    />
  )
}
