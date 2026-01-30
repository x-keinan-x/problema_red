'use client'

import { Plus } from 'lucide-react'
import React, { FC, useState } from 'react'
import { ColumnFilter } from 'src/app/(authenticated)/_components/filters/column-filter'
import { SearchBar } from 'src/app/(authenticated)/_components/filters/search-filter'

import { Button, DataTable, mapColumns, SubHeader, useFilters } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { DonationBoxColumns, getDonationBoxColumns } from './donation-box-list.columns'
import { CreateDonationBoxDrawer } from './drawers/create-donation-box-drawer'
import { CreateDonationBoxItemDrawer } from './drawers/create-donation-box-item-drawer'

interface DonationBoxListTableProps {
  offerorId: string
  offerorStoreId: string
  data: DonationBoxColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const DonationBoxListTable: FC<DonationBoxListTableProps> = ({
  offerorId,
  offerorStoreId,
  data,
  pagination,
}) => {
  const [createDonationBoxDrawerOpen, setCreateDonationBoxDrawerOpen] = useState(false)
  const [createDonationBoxItemDrawerOpen, setCreateDonationBoxItemDrawerOpen] = useState(false)
  const [donationBoxId, setDonationBoxId] = useState<string>()

  const { getFilter } = useFilters()
  const mappedColumns = mapColumns(getDonationBoxColumns())

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  function showCreateDonationBoxDrawer() {
    setCreateDonationBoxDrawerOpen(true)
  }

  function showEditDonationBoxDrawer(id: string) {
    setCreateDonationBoxItemDrawerOpen(true)
    setDonationBoxId(id)
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <SubHeader title="Listado de Cajas de donación" />
          <div className="flex gap-2">
            <Button variant="primary" icon={<Plus />} onClick={showCreateDonationBoxDrawer}>
              Agregar
            </Button>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap gap-2">
            <SearchBar className="w-[240px]" />
          </div>
          <div className="flex justify-end lg:justify-start">
            <ColumnFilter columns={mappedColumns} />
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <DataTable<DonationBoxColumns, unknown>
          columns={getDonationBoxColumns(showEditDonationBoxDrawer)}
          data={data}
          page={pagination.currentPage}
          pageSize={pagination.pageSize}
          total={pagination.totalCount}
          loading={false}
          hiddenColumns={hiddenCols}
          hidePagination
        />
      </div>
      <CustomPagination {...pagination} />

      <CreateDonationBoxDrawer
        title="Ingreso de Caja de Donación"
        offerorStoreId={offerorStoreId}
        open={createDonationBoxDrawerOpen}
        onOpenChange={setCreateDonationBoxDrawerOpen}
      />

      <CreateDonationBoxItemDrawer
        title="Ingreso de Ítems de Caja de Donación"
        offerorId={offerorId}
        donationBoxId={donationBoxId}
        open={createDonationBoxItemDrawerOpen}
        onOpenChange={setCreateDonationBoxItemDrawerOpen}
      />
    </div>
  )
}

export default DonationBoxListTable
