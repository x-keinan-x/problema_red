'use client'

import { createOfferorAction } from '../../_actions/create-offeror.action'
import { OfferorForm } from './offeror-form'

export const CreateOfferorForm = ({ onOpenChange }: { onOpenChange?: (open: boolean) => void }) => {
  return <OfferorForm handleOnSubmit={createOfferorAction} onOpenChange={onOpenChange} />
}
