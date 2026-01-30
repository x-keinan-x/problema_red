'use client'

import { FamilyWithRelations } from 'domain-clean/family/family.entity'
import { CreateFamilyUseCaseParams } from 'domain-clean/family/use-cases/create.use-case'
import { useCallback, useMemo } from 'react'

import { updateFamilyAction } from '../../_actions/update-family.action'
import { FamilyForm } from './family-form'

interface EditFamilyFormProps {
  onOpenChange?: (open: boolean) => void
  family: FamilyWithRelations
}

export const EditFamilyForm = ({ 
  onOpenChange, 
  family
}: EditFamilyFormProps) => {
  const defaultValues = useMemo(() => ({
    ...family,
    id: family.id,
    description: family.description ?? '',
    recoveryRate: family.recoveryRate ?? 0,
    assignmentModel: family.assignmentModel ?? undefined,
    requiresSize: family.requiresSize ?? false,
    payrollQuestion: family.payrollQuestion ?? false,
    minAge: family.minAge ?? undefined,
    maxAge: family.maxAge ?? undefined,
    gender: family.gender ?? undefined,
  }), [family])

  const handleUpdate = useCallback(async (data: CreateFamilyUseCaseParams) => {
    const updateData = {
      id: family.id,
      ...data,
    }

    return await updateFamilyAction(updateData)
  }, [family.id])

  return (
    <FamilyForm 
      handleOnSubmit={handleUpdate}
      onOpenChange={onOpenChange}
      defaultValues={defaultValues}
      isEdit={true}
    />
  )
}
