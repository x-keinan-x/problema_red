'use client'

import { CenterWithRelations } from 'domain-clean/center/center.entity'
import { Loader2 } from 'lucide-react'

import {
  Card,
  CardHeader,
  CardContent,
  H2,
  H3,
  P,
  Separator,
} from 'ui'

import { centerDataToRowGeneralInformation } from '../../_utils/center-data-to-row-general-information'
import { EditCenterForm } from '../forms/edit-center-form'
import { DrawerMode } from './edit-center-drawer'

interface GeneralInformationTableProps {
  data: CenterWithRelations  
  loading?: boolean
  mode?: DrawerMode
  onCenterInfoChange?: () => void
}

export function GeneralInformationTable({ data, loading, mode, onCenterInfoChange }: GeneralInformationTableProps) {
  if (mode === 'edit') {
    return (
      <EditCenterForm 
        data={data}
        onCenterInfoChange={onCenterInfoChange}
        loading={loading}
      />
    )
  }

  const rowData = data ? centerDataToRowGeneralInformation(data) : []

  return (
    <Card className="gap-5 p-5">
      <CardHeader className="p-0">
        <H2 className="text-base font-semibold">Información</H2>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex h-40 items-center justify-center">
            <Loader2 className="size-6 animate-spin text-gray-500" />
          </div>
        ) : (
          rowData && Array.from({ length: Math.ceil(rowData.length / 2) }).map((_, rowIndex) => {
            const firstItem = rowData[rowIndex * 2]
            const secondItem = rowData[rowIndex * 2 + 1]
            
            return (
              <div key={rowIndex}>
                <Separator className="w-full" orientation="horizontal" />
                <div className="flex flex-row items-center gap-6 py-4">
                  <div className="flex flex-1 flex-row items-center gap-3">
                    <span className="w-1/3">
                      <H3 className="text-sm font-semibold text-gray-600">
                        {firstItem?.label || ''}
                      </H3>
                    </span>
                    <P className="text-sm">{firstItem?.value || ''}</P>
                  </div>
                  
                  {secondItem && (
                    <div className="flex flex-1 flex-row items-center gap-3">
                      <span className="w-1/3">
                        <H3 className="text-sm font-semibold text-gray-600">
                          {secondItem.label}
                        </H3>
                      </span>
                      <P className="text-sm">{secondItem.value}</P>
                    </div>
                  )}
                </div>
              </div>
            )
          })
        )}
      </CardContent>
    </Card>
  )
}
