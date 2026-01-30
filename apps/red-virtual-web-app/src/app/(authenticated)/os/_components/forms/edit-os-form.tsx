'use client'

import { CreateSocialOrganizationInput } from '../../_actions/create-social-organization.action'
import { updateSocialOrganizationAction } from '../../_actions/update-social-organization.action'
import { CreateOSSchema } from './create-os-schema'
import { SocialOrganizationForm } from './os-form'

export const EditOSForm = ({
  id,
  descriptions,
  existingData,
}: {
  id: string
  descriptions: { id: string; label: string }[]
  existingData?: Partial<CreateOSSchema>
}) => {
  const wrappedSubmit = (data: CreateSocialOrganizationInput) =>
    updateSocialOrganizationAction({ ...data, id })

  return (
    <SocialOrganizationForm
      descriptions={descriptions}
      defaultValues={existingData}
      handleOnSubmit={wrappedSubmit}
      isEdit
    />
  )
}
