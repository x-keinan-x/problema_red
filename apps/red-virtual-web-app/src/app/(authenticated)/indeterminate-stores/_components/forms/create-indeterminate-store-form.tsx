'use client'

import { OfferorStoreForm } from '@shared-components/offeror-store/offeror-store-form'
import { CreateOfferorStoreSchema } from 'src/app/(authenticated)/offerors/_components/forms/create-offeror-store-schema'

import {
  createIndeterminateStoreAction,
  UpdateOfferorStoreInput,
} from '../../_actions/create-indeterminate-store.action'

export const CreateIndeterminateStoreForm = ({
  offerorStoreId,
  offerorId,
  defaultValues,
}: {
  onOpenChange?: (open: boolean) => void
  offerorStoreId: string
  offerorId: string
  defaultValues?: Partial<CreateOfferorStoreSchema>
}) => {
  const handleSubmit = (data: CreateOfferorStoreSchema) => {
    const payload: UpdateOfferorStoreInput = {
      ...data,
      id: offerorStoreId,
    }

    return createIndeterminateStoreAction(payload)
  }

  return (
    <OfferorStoreForm
      id={offerorStoreId}
      offerorId={offerorId}
      handleOnSubmit={handleSubmit}
      defaultValues={defaultValues}
      isEdit
    />
  )
}
