'use client'

import { useQueryClient } from '@tanstack/react-query'
import { Pencil, Trash } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

import {
  AccordionDataTable,
  Button,
  Card,
  CardContent,
  CardHeader,
  ErrorAlert,
  H2,
  useAlertContext,
} from 'ui'

import { softDeleteEntryDispatchguideItemAction } from '../_actions/soft-delete-entry-dispatch-guide-item.action'
import { softDeleteRequiresSelectionItemAction } from '../_actions/soft-delete-requires-selection-item.action'
import { useGetEntryDispatchGuideItemsWithRequiresSelectionItemsListFetcher } from '../_fetchers/use-get-entry-dispatch-guide-items-with-requires-selection-items-list'
import { useGetEntryDispatchGuideOrRequiresSelectionItemByIdFetcher } from '../_fetchers/use-get-entry-dispatch-guide-or-requires-selection-item.fetcher'
import {
  entryDispatchGuideItemsAsColumnsData,
  getEntryDispatchGuideItemsAccordionData,
} from '../_utils/map-dispatch-guide-item-to-column-data'
import { mapEntryDispatchGuideItemToFormData } from '../_utils/map-entry-dispatch-guide-item-to-form-data'
import { getEntryDispatchGuideItemListColumns } from './entry-dispatch-guide-items-list.columns'
import { EntryDispatchGuideItemFormCard } from './forms/entry-dispatch-guide-item-form-card'

interface EditEntryDispatchGuideDrawerProps {
  offerorId?: string
  entryDispatchGuideId?: string
  isEditable?: boolean
}

export function EntryDispatchGuideItemsDetailCard({
  offerorId,
  entryDispatchGuideId,
  isEditable = false,
}: EditEntryDispatchGuideDrawerProps) {
  const columns = getEntryDispatchGuideItemListColumns()
  const [showEditEntryDispatchGuideItem, setShowEditEntryDispatchGuideItem] = useState(false)
  const [showDeleteEntryDispatchGuideItem, setShowDeleteEntryDispatchGuideItem] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [entryDispatchGuideItemId, setEntryDispatchGuideItemId] = useState<string>()
  const [requiresSelection, setRequiresSelection] = useState(false)
  const router = useRouter()
  const queryClient = useQueryClient()

  const { showError, showSuccess } = useAlertContext()

  async function handleDeleteItem() {
    if (!entryDispatchGuideItemId) throw new Error('No se encontró el id del ítem')
    if (!entryDispatchGuideId) throw new Error('No se encontró el id de la guía')

    if (!requiresSelection) {
      return await softDeleteEntryDispatchguideItemAction(
        entryDispatchGuideItemId,
        entryDispatchGuideId,
      )
    } else {
      return await softDeleteRequiresSelectionItemAction(
        entryDispatchGuideItemId,
        entryDispatchGuideId,
      )
    }
  }

  const onDelete = async () => {
    setIsDeleting(true)
    try {
      const { success, message } = await handleDeleteItem()

      if (!success) {
        showError(message)

        return
      }
      showSuccess('Ítem de guía de despacho eliminado exitosamente')
      queryClient.invalidateQueries({
        queryKey: ['get-entry-dispatch-guide-items-with-requires-selection-items-list'],
      })
      setShowDeleteEntryDispatchGuideItem(false)
      router.refresh()
    } catch (error) {
      if (error instanceof Error) {
        showError(error.message)
      }
    } finally {
      setIsDeleting(false)
    }
  }

  const { data: guideItemsData } =
    useGetEntryDispatchGuideItemsWithRequiresSelectionItemsListFetcher(entryDispatchGuideId)

  const { data: entryDispatchGuideItem } =
    useGetEntryDispatchGuideOrRequiresSelectionItemByIdFetcher(
      entryDispatchGuideItemId,
      requiresSelection,
    )

  const handleEdit = (id: string, requiresSelection: boolean) => {
    setEntryDispatchGuideItemId(id)
    setRequiresSelection(requiresSelection)
    setShowEditEntryDispatchGuideItem(!showEditEntryDispatchGuideItem)
    setShowDeleteEntryDispatchGuideItem(false)
  }

  const handleDelete = (id: string, requiresSelection: boolean) => {
    setEntryDispatchGuideItemId(id)
    setRequiresSelection(requiresSelection)
    setShowDeleteEntryDispatchGuideItem(!showDeleteEntryDispatchGuideItem)
    setShowEditEntryDispatchGuideItem(false)
  }

  return (
    <Card className="gap-5 p-5">
      <CardHeader className="p-0">
        <div className="flex items-center justify-between">
          <H2 className="text-base font-semibold">Detalle Guía Despacho</H2>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <AccordionDataTable
          columns={columns}
          data={entryDispatchGuideItemsAsColumnsData(guideItemsData)}
          page={1}
          pageSize={10}
          total={entryDispatchGuideItemsAsColumnsData.length}
          hidePagination={true}
          getAccordionData={getEntryDispatchGuideItemsAccordionData}
          extraComponent={
            isEditable ? (
              <div className="flex flex-col gap-5">
                {showEditEntryDispatchGuideItem && (
                  <EntryDispatchGuideItemFormCard
                    offerorId={offerorId}
                    isEdit={true}
                    defaultValues={
                      entryDispatchGuideItem && entryDispatchGuideItemId
                        ? mapEntryDispatchGuideItemToFormData(
                            entryDispatchGuideItemId,
                            entryDispatchGuideItem,
                            requiresSelection,
                          )
                        : undefined
                    }
                    onOpenChange={setShowEditEntryDispatchGuideItem}
                  />
                )}
                {showDeleteEntryDispatchGuideItem && (
                  <ErrorAlert
                    title="¿Estas seguro que quieres eliminar?"
                    description="Esta acción eliminará el ítem de la guía de despacho correspondiente"
                    isDeleteLoading={isDeleting}
                    deleteOnClick={() => onDelete()}
                    cancelOnClick={() => setShowDeleteEntryDispatchGuideItem(false)}
                  />
                )}
              </div>
            ) : undefined
          }
          onRowClickHandler={() => setShowEditEntryDispatchGuideItem(false)}
          isEditable={isEditable}
          customActionButtons={
            isEditable
              ? (row) => (
                  <>
                    <Button
                      variant="secondary"
                      icon={<Pencil size={16} />}
                      className="p-2"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleEdit(row.id, row.requiresSelection)
                      }}
                    />
                    <Button
                      variant="secondary"
                      icon={<Trash size={16} />}
                      className="p-2"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDelete(row.id, row.requiresSelection)
                      }}
                    />
                  </>
                )
              : undefined
          }
        />
      </CardContent>
    </Card>
  )
}
