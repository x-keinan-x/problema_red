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

import { useGetDonationBoxItemByIdFetcher } from '../_fetchers/use-get-donation-box-item.fetcher'
import { useGetDonationBoxItemsListFetcher } from '../_fetchers/use-get-donation-box-items-list.fetcher'
import {
  entryDonationBoxItemsAsColumnsData,
  getDonationBoxItemsAccordionData,
} from '../_utils/map-donation-box-item-to-column-data'
import { softDeleteEntryDispatchguideItemAction } from './_actions/soft-delete-donation-box-item.action'
import { getDonationBoxItemListColumns } from './donation-box-items-list.columns'
import { DonationBoxItemFormCard } from './forms/donation-box-item-form'

interface DonationBoxItemsDetailsCardProps {
  offerorId: string
  donationBoxId?: string
  isEditable?: boolean
}

export function DonationBoxItemsDetailsCard({
  donationBoxId,
  isEditable = true,
  offerorId,
}: DonationBoxItemsDetailsCardProps) {
  const [donationBoxItemId, setDonationBoxItemId] = useState<string>()
  const [showEditDonationBoxItem, setShowEditDonationBoxItem] = useState(false)
  const [showDeleteDonationBoxItem, setShowDeleteDonationBoxItem] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const router = useRouter()
  const queryClient = useQueryClient()

  const { showError, showSuccess } = useAlertContext()

  const columns = getDonationBoxItemListColumns()

  const { data: donationBoxItemsData } = useGetDonationBoxItemsListFetcher(donationBoxId)

  const { data: donationBoxItem } = useGetDonationBoxItemByIdFetcher(donationBoxItemId)

  const onDelete = async () => {
    setIsDeleting(true)
    try {
      if (!donationBoxItemId) throw new Error('Donation box item id is required')

      const { success, message } = await softDeleteEntryDispatchguideItemAction(donationBoxItemId)

      if (!success) {
        showError(message)

        return
      }
      showSuccess('Ítem de caja de donación eliminado exitosamente')
      queryClient.invalidateQueries({
        queryKey: ['get-donation-box-items-list'],
      })
      setShowDeleteDonationBoxItem(false)
      router.refresh()
    } catch (error) {
      if (error instanceof Error) {
        showError(error.message)
      }
    } finally {
      setIsDeleting(false)
    }
  }

  const handleEdit = (id: string) => {
    setDonationBoxItemId(id)
    setShowEditDonationBoxItem(!showEditDonationBoxItem)
    setShowDeleteDonationBoxItem(false)
  }

  const handleDelete = (id: string) => {
    setDonationBoxItemId(id)
    setShowDeleteDonationBoxItem(!showDeleteDonationBoxItem)
    setShowEditDonationBoxItem(false)
  }

  return (
    <Card className="gap-5 p-5">
      <CardHeader className="p-0">
        <div className="flex items-center justify-between">
          <H2 className="text-base font-semibold">Detalle Caja de Donación</H2>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <AccordionDataTable
          columns={columns}
          data={entryDonationBoxItemsAsColumnsData(donationBoxItemsData)}
          page={1}
          pageSize={10}
          total={entryDonationBoxItemsAsColumnsData.length}
          hidePagination={true}
          getAccordionData={getDonationBoxItemsAccordionData}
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
                        handleEdit(row.id)
                      }}
                    />
                    <Button
                      variant="secondary"
                      icon={<Trash size={16} />}
                      className="p-2"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDelete(row.id)
                      }}
                    />
                  </>
                )
              : undefined
          }
          extraComponent={
            isEditable ? (
              <div className="flex flex-col gap-5">
                {showEditDonationBoxItem && (
                  <DonationBoxItemFormCard
                    offerorId={offerorId}
                    isEdit={true}
                    defaultValues={
                      donationBoxItem && donationBoxItemId
                        ? {
                            ...donationBoxItem,
                            id: donationBoxItem.id,
                            offerorSku: donationBoxItem.offerorSkuCode,
                            expirationDate: donationBoxItem.expirationDate
                              ? new Date(donationBoxItem.expirationDate)
                              : undefined,
                          }
                        : undefined
                    }
                    onOpenChange={setShowEditDonationBoxItem}
                  />
                )}
                {showDeleteDonationBoxItem && (
                  <ErrorAlert
                    title="¿Estas seguro que quieres eliminar?"
                    description="Esta acción eliminará el ítem de la guía de despacho correspondiente"
                    isDeleteLoading={isDeleting}
                    deleteOnClick={() => onDelete()}
                    cancelOnClick={() => setShowDeleteDonationBoxItem(false)}
                  />
                )}
              </div>
            ) : undefined
          }
        />
      </CardContent>
    </Card>
  )
}
