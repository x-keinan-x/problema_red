'use client'

import { createSealAction } from '../../_actions/create-seal.action'
import { SealForm } from './seal-form'

export const CreateSealForm = ({ onOpenChange }: { onOpenChange?: (open: boolean) => void }) => {
  return <SealForm handleOnSubmit={createSealAction} onOpenChange={onOpenChange} />
}
