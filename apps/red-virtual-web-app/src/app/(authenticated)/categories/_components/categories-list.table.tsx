'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

import { DraggableDataTable, SubHeader, useAlertContext } from 'ui'

import { updateFoodCategoryMealTypeTupleOrderAction } from '../_actions/update-food-category-meal-type-tuple-order.action'
import { CategoriesColumns, getCategoriesColumns } from './categories-list.columns'
import { ReorderRowsButton } from './reorder-rows-button'

const columns = getCategoriesColumns()

interface CategoriesListTableProps {
  data: CategoriesColumns[]
}

export default function CategoriesListTable({ data }: CategoriesListTableProps) {
  const [changedRows, setChangedRows] = useState<string[]>([])
  const [reorderedRows, setReorderedRows] = useState<CategoriesColumns[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const router = useRouter()

  const { showError, showSuccess } = useAlertContext()

  const handleReorder = (newData: CategoriesColumns[]) => {
    setReorderedRows(newData)
  }

  const handleChangedIdsChange = (ids: string[]) => {
    setChangedRows(ids)
  }

  const handleChangeOrderButton = async () => {
    setIsLoading(true)
    try {
      const { success, message } = await updateFoodCategoryMealTypeTupleOrderAction(reorderedRows)

      if (!success) {
        showError(message)

        return
      }

      //TODO: Repair the revaluidate path and delete this window reload
      window.location.reload()
      showSuccess('Orden actualizado exitosamente')
    } finally {
      router.refresh()
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <SubHeader title="Orden de Categorías de Comida" />
          <div className="flex gap-2">
            {changedRows.length > 0 && (
              <ReorderRowsButton
                handleChangeOrderButton={handleChangeOrderButton}
                loading={isLoading}
              />
            )}
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <DraggableDataTable
          columns={columns}
          data={data}
          onDragEnd={handleReorder}
          onChangedIdsChange={handleChangedIdsChange}
        />
      </div>
    </div>
  )
}
