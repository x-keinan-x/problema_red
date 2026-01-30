'use client'

import React, { FC } from 'react'

import { DataTable } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { SocialWorkersDrawer } from './drawers/social-workers-drawer'
import {
  getSupervisionPlanningColumns,
  SupervisionPlanningColumns,
} from './supervision-planning-list.columns'

interface SupervisionPlanningListTableProps {
  data: SupervisionPlanningColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
  socialWorkerUsers: { id: string; rut: string; fullName: string }[]
}

const SupervisionPlanningTable: FC<SupervisionPlanningListTableProps> = ({
  data,
  pagination,
  socialWorkerUsers,
}) => {
  const [supervisionVisitId, setSupervisionVisitId] = React.useState<string>('')
  const [isSocialWorkersDrawerOpen, setIsSocialWorkersDrawerOpen] = React.useState<boolean>(false)

  function showSocialWorkerDrawer(id: string) {
    setSupervisionVisitId(id)
    setIsSocialWorkersDrawerOpen(true)
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <h2 className="text-2xl font-semibold">Agenda de supervisión</h2>
        </div>
      </div>
      <DataTable<SupervisionPlanningColumns, unknown>
        columns={getSupervisionPlanningColumns(showSocialWorkerDrawer)}
        data={data}
        page={pagination.currentPage}
        pageSize={pagination.pageSize}
        total={pagination.totalCount / Math.max(pagination.pageSize, 1)}
        hidePagination
      />
      <CustomPagination {...pagination} />
      <SocialWorkersDrawer
        open={isSocialWorkersDrawerOpen}
        onOpenChange={setIsSocialWorkersDrawerOpen}
        supervisionVisitId={supervisionVisitId}
        socialWorkerUsers={socialWorkerUsers}
      />
    </div>
  )
}

export default SupervisionPlanningTable
