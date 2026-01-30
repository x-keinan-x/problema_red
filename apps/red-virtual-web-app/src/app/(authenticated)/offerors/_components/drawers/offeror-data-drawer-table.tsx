import { ColumnDef } from '@tanstack/react-table'
import { Pencil, Plus, X } from 'lucide-react'
import React from 'react'

import {
  Button,
  H2,
  Card,
  CardContent,
  AccordionDataTable,
  KeyValuePair,
  ConfirmDeleteDialog,
  useAlertContext,
} from 'ui'

const DEFAULT_PAGE = 1
const DEFAULT_PAGE_SIZE = 10

interface OfferorDataDrawerTableProps<TData, TValue, TSchema> {
  data: TData[]
  listText: string
  parentItemId: string
  isLoading: boolean
  getDataListColumns: () => ColumnDef<TData, TValue>[]
  getDataAccordionData: (row: TData) => KeyValuePair[]
  onDataChange?: () => void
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

export function OfferorDataDrawerTable<TData, TValue, TSchema>({
  data,
  listText,
  parentItemId,
  isLoading,
  getDataListColumns,
  getDataAccordionData,
  onDataChange,
  CreateOfferorDataForm,
  deleteItemProps,
}: OfferorDataDrawerTableProps<TData, TValue, TSchema>) {
  const [isAddFormOpen, setIsAddFormOpen] = React.useState(false)
  const [editingItem, setEditingItem] = React.useState<TData | null>(null)
  const [itemToDelete, setItemToDelete] = React.useState<TData | null>(null)
  const { showSuccess, showError } = useAlertContext()

  const handleDeleteItem = async (item: TData) => {
    setItemToDelete(item)
  }

  async function confirmDelete() {
    if (!itemToDelete || !deleteItemProps) return

    const result = await deleteItemProps.deleteItemAction(deleteItemProps.getItemId(itemToDelete))

    if (result.success) {
      showSuccess('Eliminación exitosa', result.message)
    } else {
      showError('Error al eliminar', result.message)
    }
    onDataChange?.()
    setItemToDelete(null)
  }

  const openEditForm = (item: TData) => {
    setEditingItem(item)
    setIsAddFormOpen(true)
  }

  const closeEditForm = () => {
    setIsAddFormOpen(false)
    setEditingItem(null)
  }

  const columns = getDataListColumns()

  return (
    <Card className="gap-5 p-5">
      <CardContent>
        <div className="space-y-4">
          <CreateOfferorDataForm
            isOpen={isAddFormOpen}
            onClose={closeEditForm}
            onSubmit={() => onDataChange?.()}
            editItem={editingItem}
            isEditMode={!!editingItem}
            parentItemId={parentItemId}
          />
          <div className="flex items-center justify-between">
            <H2 className="text-lg font-medium leading-none text-gray-900">{listText}</H2>
            {!isAddFormOpen && (
              <Button
                onClick={() => setIsAddFormOpen(true)}
                icon={<Plus size={16} />}
                variant="primary"
                size="sm"
              >
                Agregar
              </Button>
            )}
          </div>
          <hr className="border-t border-gray-200" />
          <div className="rounded-lg border border-gray-200">
            <AccordionDataTable
              columns={columns}
              data={data}
              page={DEFAULT_PAGE}
              pageSize={DEFAULT_PAGE_SIZE}
              total={data.length}
              loading={isLoading}
              hidePagination={true}
              getAccordionData={getDataAccordionData}
              customActionButtons={(item) => (
                <div className="flex gap-1">
                  <Button
                    variant="secondary"
                    icon={<Pencil size={16} />}
                    className="px-2"
                    onClick={() => openEditForm(item)}
                  />
                  {deleteItemProps && (
                    <Button
                      variant="secondary"
                      icon={<X size={16} />}
                      className="px-2"
                      onClick={() => handleDeleteItem(item)}
                    />
                  )}
                </div>
              )}
            />
          </div>
        </div>
      </CardContent>
      <ConfirmDeleteDialog
        open={!!itemToDelete}
        onOpenChange={(open) => !open && setItemToDelete(null)}
        onConfirm={confirmDelete}
        itemName={(() => {
          if (!itemToDelete || !deleteItemProps) return ''

          return deleteItemProps.getItemName(itemToDelete)
        })()}
        deletedReasonInput={false}
      />
    </Card>
  )
}
