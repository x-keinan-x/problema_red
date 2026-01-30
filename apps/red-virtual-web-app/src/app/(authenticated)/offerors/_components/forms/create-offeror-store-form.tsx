'use client'

import { createOfferorStoreAction } from '../../_actions/create-offeror-store.action'
import { OfferorStoreForm } from '../../../../_shared-components/offeror-store/offeror-store-form'

export const CreateOfferorStoreForm = ({
  offerorId,
}: {
  onOpenChange?: (open: boolean) => void
  offerorId: string
}) => {
  return <OfferorStoreForm handleOnSubmit={createOfferorStoreAction} offerorId={offerorId} />
}
