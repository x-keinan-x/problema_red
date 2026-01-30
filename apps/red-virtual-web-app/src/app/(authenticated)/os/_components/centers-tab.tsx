'use client'

import { useQueryClient } from '@tanstack/react-query'
import React from 'react'

import { CenterListItem } from '../_utils/centers-data-to-row-information'
import { CenterDetailDrawer } from '../../centers/_components/center-detail-drawer'
import { EditCenterDrawer } from '../../centers/_components/edit-center-drawer/edit-center-drawer'
import { useCenterDetailFetcher } from '../../centers/_fetchers/get-center-detail.fetcher'
import { centerDataToRowInformation } from '../../centers/_utils/center-data-to-row-information'
import CentersListServerTable from './centers-list-server.table'

interface CentersTabProps {
  socialOrganizationId: string
  data: CenterListItem[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

export const CentersTab: React.FC<CentersTabProps> = ({ socialOrganizationId, data, pagination }) => {
  const [isDrawerOpen, setIsDrawerOpen] = React.useState<boolean>(false)
  const [isEditDrawerOpen, setIsEditDrawerOpen] = React.useState<boolean>(false)
  const [centerId, setCenterId] = React.useState<string>()
  const [initialTab, setInitialTab] = React.useState<string>('information')

  const { data: centerDetails, isLoading } = useCenterDetailFetcher(centerId)
  const queryClient = useQueryClient()

  const handleCenterInfoChange = () => {
    if (centerId) {
      queryClient.invalidateQueries({ queryKey: ['get-center-detail', centerId] })
    }
  }
  
  const handleTabClick = (id: string, tab: string) => {
    setCenterId(id)
    setInitialTab(tab)
    setIsEditDrawerOpen(true)
  }

  return (
    <>
      <CentersListServerTable 
        socialOrganizationId={socialOrganizationId}
        data={data} 
        pagination={pagination} 
        onTabClick={handleTabClick}
      />
      <CenterDetailDrawer
        title="Información Centro"
        open={isDrawerOpen}
        onOpenChange={setIsDrawerOpen}
        data={centerDetails ? centerDataToRowInformation(centerDetails) : undefined}
        loading={isLoading}
      />
      {centerDetails && (
        <EditCenterDrawer
          open={isEditDrawerOpen}
          onOpenChange={setIsEditDrawerOpen}
          data={centerDetails}
          loading={isLoading}
          mode="edit"
          centerId={centerId}
          initialTab={initialTab}
          onCenterInfoChange={handleCenterInfoChange}
        />
      )}
    </>
  )
}
