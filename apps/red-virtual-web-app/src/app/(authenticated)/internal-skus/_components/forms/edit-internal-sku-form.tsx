'use client'

import { updateInternalSkuAction } from '../../_actions/update-internal-sku.action'
import { CreateInternalSkuSchema } from './create-internal-sku-schema'
import { InternalSkuForm } from './internal-sku-form'

interface EditInternalSkuCardProps {
  id: string
  isOpen?: boolean
  defaultValues?: Partial<CreateInternalSkuSchema>
  onOpenChange?: (open: boolean) => void
}

export const EditInternalSkuFormCard = ({
  id,
  isOpen,
  defaultValues,
  onOpenChange,
}: EditInternalSkuCardProps) => {
  const handleUpdateInternalSku = async (data: CreateInternalSkuSchema & { id?: string }) => {
    const { code, productId, seals, ...internalSkuDetailData } = data

    const result = await updateInternalSkuAction({
      internalSkuDetail: internalSkuDetailData,
      internalSku: { code, productId, id },
      seals: seals?.map((seal) => seal.id),
    })

    return result
  }

  return (
    <InternalSkuForm
      id={id}
      isOpen={isOpen}
      isEdit
      handleOnSubmit={handleUpdateInternalSku}
      onOpenChange={onOpenChange}
      defaultValues={defaultValues}
    />
  )
}
