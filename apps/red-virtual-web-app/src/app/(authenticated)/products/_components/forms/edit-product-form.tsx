'use client'

import { FamilyType } from 'domain-clean/enums'
import { ProductWithRelations } from 'domain-clean/product/product.entity'
import { CreateProductUseCaseParams } from 'domain-clean/product/use-cases/create.use-case'
import { useCallback, useMemo } from 'react'

import { updateProductAction } from '../../_actions/update-product.action'
import {
  DescriptionOption,
  ComplementaryGroupOption,
  SubstituteGroupOption,
} from './create-product-schema'
import { ProductForm } from './product-form'

interface EditProductFormProps {
  onOpenChange?: (open: boolean) => void
  families: { id: string; name: string; isFood: boolean }[]
  descriptionOptions: DescriptionOption[]
  complementaryGroupOptions: ComplementaryGroupOption[]
  substituteGroupOptions: SubstituteGroupOption[]
  product: ProductWithRelations
}

export const EditProductForm = ({
  onOpenChange,
  families,
  descriptionOptions,
  complementaryGroupOptions,
  substituteGroupOptions,
  product,
}: EditProductFormProps) => {
  const defaultValues = useMemo(
    () => ({
      ...product,
      familyType: product.family?.isFood ? FamilyType.FOOD : FamilyType.NON_FOOD,
      dailyLimit: product.dailyLimit ?? 0,
      recoveryRate: product.recoveryRate ?? product.family?.recoveryRate ?? undefined,
      consumptionAmount: product.consumptionAmount ?? undefined,
      daysInterval: product.daysInterval ?? undefined,
      beneficiariesCount: product.beneficiariesCount ?? undefined,
      sizingModel: product.sizingModel ?? undefined,
      ageSegments: product.ageSegments || [],
      descriptions: product.descriptions?.map((d) => ({ id: d.id, name: d.label })) || [],
      complementaryGroups:
        product.complementaryGroupToProducts?.flatMap((cgtp) => {
          const f = complementaryGroupOptions.find((cgo) => cgo.id === cgtp.complementaryGroupId)

          return f ? [{ id: cgtp.complementaryGroupId, name: f.name }] : []
        }) || [],
      substituteGroups:
        product.substituteGroupToProducts?.flatMap((sgtp) => {
          const f = substituteGroupOptions.find((sgo) => sgo.id === sgtp.substituteGroupId)

          return f ? [{ id: sgtp.substituteGroupId, name: f.name }] : []
        }) || [],
    }),
    [product, complementaryGroupOptions, substituteGroupOptions],
  )

  const handleUpdate = useCallback(
    async (data: CreateProductUseCaseParams) => {
      const updateData = {
        id: product.id,
        ...data,
      }

      return await updateProductAction(updateData)
    },
    [product.id],
  )

  return (
    <ProductForm
      handleOnSubmit={handleUpdate}
      onOpenChange={onOpenChange}
      families={families}
      descriptionOptions={descriptionOptions}
      complementaryGroupOptions={complementaryGroupOptions}
      substituteGroupOptions={substituteGroupOptions}
      defaultValues={defaultValues}
      isEdit={true}
    />
  )
}
