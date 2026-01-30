'use client'

import { createSocialOrganizationAction } from '../../_actions/create-social-organization.action'
import { SocialOrganizationForm } from './os-form'

export const CreateOSForm = ({
  descriptions,
}: {
  descriptions: { id: string; label: string }[]
}) => {
  return (
    <SocialOrganizationForm
      descriptions={descriptions}
      handleOnSubmit={createSocialOrganizationAction}
    />
  )
}
