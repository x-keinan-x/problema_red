'use client'

import { createProductAction } from '../../_actions/create-product.action'
import {
  DescriptionOption,
  ComplementaryGroupOption,
  SubstituteGroupOption,
} from '../forms/create-product-schema'
import { ProductForm } from './product-form'

export const CreateProductForm = ({
  onOpenChange,
  families,
  descriptionOptions,
  complementaryGroupOptions,
  substituteGroupOptions,
}: {
  onOpenChange?: (open: boolean) => void
  families: { id: string; name: string; isFood: boolean }[]
  descriptionOptions: DescriptionOption[]
  complementaryGroupOptions: ComplementaryGroupOption[]
  substituteGroupOptions: SubstituteGroupOption[]
}) => {
  return (
    <ProductForm
      handleOnSubmit={createProductAction}
      onOpenChange={onOpenChange}
      families={families}
      descriptionOptions={descriptionOptions}
      complementaryGroupOptions={complementaryGroupOptions}
      substituteGroupOptions={substituteGroupOptions}
    />
  )
}
