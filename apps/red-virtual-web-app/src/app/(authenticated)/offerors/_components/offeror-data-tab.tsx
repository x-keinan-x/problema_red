'use client'

import { ColumnDef } from '@tanstack/table-core'

import { H1, KeyValuePair } from 'ui'

import { OfferorDataDrawerTable } from './drawers/offeror-data-drawer-table'

export interface OfferorDataTabProps<TData, TValue, TSchema> {
  title?: string
  listText: string
  icon?: React.ReactNode
  fetcher: (offerorId: string) => { data?: TData[]; isLoading: boolean; refetch: () => void }
  offerorId: string
  mapData?: (item: TData) => TData
  getDataListColumns: () => ColumnDef<TData, TValue>[]
  getDataAccordionData: (row: TData) => KeyValuePair[]
  CreateOfferorDataForm: React.ComponentType<{
    isOpen: boolean
    onClose: () => void
    onSubmit: (data: TSchema) => void
    editItem?: TData | null
    isEditMode?: boolean
    parentItemId: string
  }>
  deleteItemProps?: {
    deleteItemAction: (
      itemId: string,
    ) => Promise<{ success: boolean; message: string; data?: object | null }>
    getItemId: (item: TData) => string
    getItemName: (item: TData) => string
  }
}

export function OfferorDataTab<TData, TValue, TSchema>({
  title,
  listText,
  icon,
  fetcher,
  offerorId,
  mapData,
  getDataListColumns,
  getDataAccordionData,
  CreateOfferorDataForm,
  deleteItemProps,
}: OfferorDataTabProps<TData, TValue, TSchema>) {
  const { data, isLoading, refetch } = fetcher(offerorId)
  const parsedData: TData[] = mapData ? data?.map(mapData) || [] : data || []

  const handleDataChange = () => {
    refetch()
  }

  return (
    <div className="flex flex-row justify-between">
      <div className="flex flex-row items-center gap-2">
        {icon}
        <H1 className="text-lg font-semibold">{title}</H1>
      </div>
      <OfferorDataDrawerTable
        data={parsedData}
        listText={listText}
        parentItemId={offerorId}
        isLoading={isLoading}
        getDataListColumns={getDataListColumns}
        getDataAccordionData={getDataAccordionData}
        onDataChange={handleDataChange}
        CreateOfferorDataForm={CreateOfferorDataForm}
        deleteItemProps={deleteItemProps}
      />
    </div>
  )
}
