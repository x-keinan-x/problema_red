'use client'

import { createEntryDispatchGuideAction } from '../../_actions/create-entry-dispatch-guide.action'
import { EntryDispatchGuideForm } from './entry-dispatch-guide-form'

export const CreateEntryDispatchGuideForm = ({
  onOpenChange,
}: {
  onOpenChange?: (open: boolean) => void
}) => {
  return (
    <EntryDispatchGuideForm
      handleOnSubmit={createEntryDispatchGuideAction}
      onOpenChange={onOpenChange}
    />
  )
}
