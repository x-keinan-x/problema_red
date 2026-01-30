'use client'

import { CenterStatus } from 'domain-clean/enums'
import { Plus } from 'lucide-react'
import React, { FC, useState } from 'react'
import { centerStatusTranslation } from 'translations'

import { DataTable, Button } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { getCenterStatusToClassName, getCenterStatusClassNameByText } from '../_utils/center-status.util'
import { CenterListItem } from '../_utils/centers-data-to-row-information'
import { SearchBar } from '../../_components/filters/search-filter'
import { CreateCenterDrawer } from '../../centers/_components/create-center-drawer'
import { getCentersColumns } from './centers-list.columns'

interface CentersListServerTableProps {
  socialOrganizationId: string
  data: CenterListItem[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
  onTabClick: (id: string, tab: string) => void
}

const CentersListServerTable: FC<CentersListServerTableProps> = ({
  socialOrganizationId,
  data,
  pagination,
  onTabClick,
}) => {
  const [isCreateCenterOpen, setIsCreateCenterOpen] = useState(false)

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-baseline justify-between">
        <h2 className="text-lg font-medium leading-none text-gray-900">Listado de Centros</h2>
        <Button 
          variant="primary" 
          icon={<Plus size={16} />}
          onClick={() => setIsCreateCenterOpen(true)}
        >
          Agregar
        </Button>
      </div>
      
      <hr className="border-gray-200" />
      
      <div className="flex flex-row items-end justify-between">
        <div className="flex flex-row gap-2">
          <SearchBar className="w-[300px]" />
        </div>
      </div>
              <DataTable<CenterListItem, unknown>
        columns={getCentersColumns(onTabClick)}
        data={data}
        page={pagination.currentPage}
        pageSize={pagination.pageSize}
        total={pagination.totalCount / Math.max(pagination.pageSize, 1)}
        loading={false}
        hidePagination
        legend={{
          valueKey: 'status',
          getValueToClassName: getCenterStatusToClassName,
          valueMapper: centerStatusTranslation,
          getClassNameByText: getCenterStatusClassNameByText,
          orderedValues: [CenterStatus.ACTIVE, CenterStatus.INACTIVE, CenterStatus.SUSPENDED],
        }}
      />
      
      <CustomPagination 
        currentPage={pagination.currentPage}
        totalCount={pagination.totalCount}
        pageSize={pagination.pageSize}
      />
      
      <CreateCenterDrawer
        socialOrganizationId={socialOrganizationId}
        open={isCreateCenterOpen}
        onOpenChange={setIsCreateCenterOpen}
      />
    </div>
  )
}

export default CentersListServerTable
