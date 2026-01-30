import React from 'react'

import UsersListTable from './_components/users-list.table'
import { listRolesFetcher } from './_fetchers/list-roles.fetcher'
import { listUsersFetcher } from './_fetchers/list-users.fetcher'
import { getUsersListFilters, UsersSearchParams } from './_utils/get-users-list-filter'

export default async function DemoUsersDataTable({
  searchParams,
}: {
  searchParams: UsersSearchParams
}) {
  const filters = getUsersListFilters(searchParams)
  const usersResponse = await listUsersFetcher({ 
    page: filters.page, 
    pageSize: filters.pageSize,
    search: filters.searchTerm
  })
  const roles = await listRolesFetcher()

  return (
    <div className="p-4">
      <UsersListTable
        data={usersResponse.users.map((user) => ({
          id: user.id,
          firebaseUID: user.firebaseUID,
          firstName: user.firstName,
          fatherLastName: user.fatherLastName,
          motherLastName: user.motherLastName,
          rut: user.rut,
          email: user.email,
          status: user.status,
        }))}
        roles={roles.map((role) => ({
          id: role.id,
          name: role.name,
        }))}
      />
    </div>
  )
}
