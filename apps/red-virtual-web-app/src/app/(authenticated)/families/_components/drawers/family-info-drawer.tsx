'use client'

import { AssignmentModel, Gender } from 'domain-clean/enums'
import { FamilyWithRelations } from 'domain-clean/family/family.entity'
import { assignmentModelTranslation, genderTranslation } from 'translations'

import { DetailInformationDrawer, KeyValuePair } from 'ui'

type FamilyInfoDrawerProps = {
  title: string
  open: boolean
  onOpenChange: (open: boolean) => void
  family: FamilyWithRelations | undefined
}

export const FamilyInfoDrawer = ({ title, open, onOpenChange, family }: FamilyInfoDrawerProps) => {
  const data = familyToKeyValuePairs(family)
  
  return (
    <DetailInformationDrawer
      title={title}
      open={open}
      onOpenChange={onOpenChange}
      data={data}
      loading={!family}
    />
  )
}

function familyToKeyValuePairs(family: FamilyWithRelations | undefined): KeyValuePair[] {
  if (!family) return []
  
  const isFood = family.isFood
  const assignmentModel = family.assignmentModel ?? null
  const showBasketConfig = isFood === false && assignmentModel === AssignmentModel.PER_BENEFICIARY

  const baseInfo: KeyValuePair[] = [
    { label: 'Familia', value: family.name },
    { label: 'Tipo de familia', value: isFood ? 'Alimento' : 'No alimento' },
    { label: 'Descripción', value: family.description ?? '-' },
    { label: 'Tasa recuperación', value: `$${family.recoveryRate}` },
    { label: 'Modelo asignación', value: assignmentModel ? assignmentModelTranslation[assignmentModel] : '-' },
  ]

  if (showBasketConfig) {
    const basketConfig: KeyValuePair[] = [
      { label: 'Género', value: family.gender ? genderTranslation[family.gender as Gender] : '-' },
      { label: 'Edad mínima', value: family.minAge != null ? String(family.minAge) : '-' },
      { label: 'Edad máxima', value: family.maxAge != null ? String(family.maxAge) : '-' },
      { label: 'Requiere talla', value: family.requiresSize ? 'Sí' : 'No' },
      { label: 'Pregunta nómina', value: family.payrollQuestion ? 'Sí' : 'No' },
    ]

    return [...baseInfo, ...basketConfig]
  }

  return baseInfo
}
