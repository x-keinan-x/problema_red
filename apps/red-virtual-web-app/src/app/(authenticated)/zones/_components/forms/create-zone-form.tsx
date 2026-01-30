'use client'

import { createZoneAction } from '../../_actions/create-zone.action'
import { ZoneForm } from './zone-form'

export const CreateZoneForm = ({ onOpenChange }: { onOpenChange?: (open: boolean) => void }) => {
  return <ZoneForm handleOnSubmit={createZoneAction} onOpenChange={onOpenChange} />
}
