'use client'

import { ColumnDef } from '@tanstack/table-core'
import { X } from 'lucide-react'

import { Drawer, DrawerContent, DrawerHeader, DrawerClose, Button, H1, KeyValuePair } from 'ui'

import { OfferorDataDrawerTable } from './offeror-data-drawer-table'

/**
 * Generic Drawer component to display and manage offeror-related data.
 * TData: Type of the data to be displayed in the drawer.
 * TValue: Type of the values in the data table (what ColumnDef uses).
 * TSchema: Schema type of the data that onSubmit receives.
 */
export interface OfferorDataDrawerProps<TData, TValue, TSchema> {
  title: string
  listText: string
  icon: React.ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
  fetcher: (offerorId: string) => { data?: TData[]; isLoading: boolean; refetch: () => void }
  parentItemId: string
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

export function OfferorDataDrawer<TData, TValue, TSchema>({
  title,
  listText,
  icon,
  open,
  onOpenChange,
  fetcher,
  parentItemId,
  mapData,
  getDataListColumns,
  getDataAccordionData,
  CreateOfferorDataForm,
  deleteItemProps,
}: OfferorDataDrawerProps<TData, TValue, TSchema>) {
  const { data, isLoading, refetch } = fetcher(parentItemId)
  const parsedData: TData[] = mapData ? data?.map(mapData) || [] : data || []

  const handleDataChange = () => {
    refetch()
  }

  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              {icon}
              <H1 className="text-lg font-semibold">{title}</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <OfferorDataDrawerTable
          data={parsedData}
          listText={listText}
          parentItemId={parentItemId}
          isLoading={isLoading}
          getDataListColumns={getDataListColumns}
          getDataAccordionData={getDataAccordionData}
          onDataChange={handleDataChange}
          CreateOfferorDataForm={CreateOfferorDataForm}
          deleteItemProps={deleteItemProps}
        />
      </DrawerContent>
    </Drawer>
  )
}
