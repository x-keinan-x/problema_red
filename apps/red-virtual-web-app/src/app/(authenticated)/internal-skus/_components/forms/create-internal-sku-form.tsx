'use client'

import { createInternalSkuAction } from '../../_actions/create-internal-sku.action'
import { CreateInternalSkuSchema } from './create-internal-sku-schema'
import { InternalSkuForm } from './internal-sku-form'

interface CreateInternalSkuCardProps {
  isEdit?: boolean
  onOpenChange?: React.Dispatch<React.SetStateAction<boolean>>
}

export const CreateInternalSkuFormCard = ({ isEdit, onOpenChange }: CreateInternalSkuCardProps) => {
  const handleCreateInternalSku = async (data: CreateInternalSkuSchema) => {
    const { code, productId, seals, ...internalSkuDetailData } = data

    const result = await createInternalSkuAction({
      internalSkuDetail: internalSkuDetailData,
      internalSku: { code, productId },
      seals: seals?.map((seal) => seal.id),
    })

    return result
  }

  return (
    <InternalSkuForm
      handleOnSubmit={handleCreateInternalSku}
      isEdit={isEdit}
      onOpenChange={onOpenChange}
    />
  )
}
