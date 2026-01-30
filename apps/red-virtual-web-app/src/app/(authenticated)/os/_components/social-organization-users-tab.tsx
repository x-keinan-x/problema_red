'use client'

import { useSocialOrganizationUsersFetcher } from '../_fetchers/list-social-organization-users.fetcher'
import { SocialOrganizationUsersTable } from './social-organization-users-table'

interface SocialOrganizationUsersTabProps {
  socialOrganizationId: string
}

export function SocialOrganizationUsersTab({ socialOrganizationId }: SocialOrganizationUsersTabProps) {
  const { data, isLoading, refetch } = useSocialOrganizationUsersFetcher(socialOrganizationId)

  const handleUsersChange = () => {
    refetch()
  }

  const users = data?.map(userData => userData.user)

  return (
    <SocialOrganizationUsersTable
      data={users ?? []}
      loading={isLoading}
      socialOrganizationId={socialOrganizationId}
      onUsersChange={handleUsersChange}
    />
  )
}
