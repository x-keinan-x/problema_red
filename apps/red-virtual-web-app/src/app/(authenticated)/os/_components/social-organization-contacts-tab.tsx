'use client'

import { useSocialOrganizationContactsFetcher } from '../_fetchers/list-social-organization-contacts.fetcher'
import { SocialOrganizationContactsTable } from './social-organization-contacts-table'

interface SocialOrganizationContactsTabProps {
  socialOrganizationId: string
}

export function SocialOrganizationContactsTab({ socialOrganizationId }: SocialOrganizationContactsTabProps) {
  const { data: contacts, isLoading, refetch } = useSocialOrganizationContactsFetcher(socialOrganizationId)

  const handleContactsChange = () => {
    refetch()
  }

  return (
    <SocialOrganizationContactsTable
      data={contacts || []}
      loading={isLoading}
      socialOrganizationId={socialOrganizationId}
      onContactsChange={handleContactsChange}
    />
  )
}
