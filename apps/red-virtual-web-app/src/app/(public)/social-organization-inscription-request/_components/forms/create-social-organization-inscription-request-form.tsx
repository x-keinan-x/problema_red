'use client'

import { createSocialOrganizationInscriptionRequestAction } from '../../_actions/create-social-organization-inscription.action'
import { SocialOrganizationInscriptionForm } from './social-organization-inscription-form'

export const CreateSocialOrganizationInscriptionRequestForm = () => {
  return (
    <SocialOrganizationInscriptionForm
      handleOnSubmit={createSocialOrganizationInscriptionRequestAction}
    />
  )
}
