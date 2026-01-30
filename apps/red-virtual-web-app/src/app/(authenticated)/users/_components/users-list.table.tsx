'use client'

import { Permission } from 'domain-clean/enums'
import React, { FC, useState } from 'react'

import { DataTable, useFilters, SubHeader } from 'ui'

import { ColumnFilter } from '../../_components/filters/column-filter'
import { SearchBar } from '../../_components/filters/search-filter'
import { CreateUserModal } from './create-user-modal'
import { UserDetailDrawer } from './user-detail-drawer'
import { getUserColumns, UserColumns } from './users-list.columns'

interface UsersListTableProps {
  data: UserColumns[]
  roles: {
    id: number
    name: string
  }[]
}

const UsersListTable: FC<UsersListTableProps> = ({ data, roles }) => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<UserColumns | null>(null)
  const { getFilter } = useFilters()

  const handleViewUser = (user: UserColumns) => {
    setSelectedUser(user)
  }

  const handleCloseDrawer = () => {
    setSelectedUser(null)
  }

  const columns = getUserColumns(handleViewUser)
  const mappedColumns = columns
    .filter((col) => !!col.id)
    .map((col) => ({ id: col.id ?? '', value: String(col.header) }))

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  return (
    <div className="flex flex-col gap-4">
      <SubHeader
        title="Buscador de personas"
        className="py-6 pl-6"
        actions={[
          {
            id: 'crear',
            label: 'Crear Usuario',
            variant: 'primary',
            onClick: () => setIsCreateModalOpen(true),
            requiredPermission: Permission.USER_CREATE,
          },
        ]}
      />
      <div className="flex flex-row">
        <div className="w-96">
          <SearchBar />
        </div>
        <div className="ml-auto">
          <ColumnFilter columns={mappedColumns} />
        </div>
      </div>
      <DataTable<UserColumns, unknown>
        columns={columns}
        data={data}
        page={1}
        pageSize={5}
        total={data.length}
        loading={false}
        baseRedirectUrl="/users"
        options={{ meta: {} }}
        hiddenColumns={hiddenCols}
      />

      <CreateUserModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        roles={roles}
      />

      <UserDetailDrawer
        userId={selectedUser?.id ?? ''}
        open={selectedUser !== null}
        onOpenChange={(open) => !open && handleCloseDrawer()}
        roles={roles}
      />
    </div>
  )
}

export default UsersListTable
