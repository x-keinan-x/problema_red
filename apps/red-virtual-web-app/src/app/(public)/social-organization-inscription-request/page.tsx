import { H1 } from 'ui'

import { CreateSocialOrganizationInscriptionRequestForm } from './_components/forms/create-social-organization-inscription-request-form'

export default async function CreateSocialOrganizationInscriptionRequestPage() {
  return (
    <>
      <div className="flex flex-col gap-3 px-8 py-6">
        <H1 className="text-2xl font-bold">Nueva Solicitud de Inscripción</H1>
        <hr className="border-t border-gray-200" />
        <CreateSocialOrganizationInscriptionRequestForm />
      </div>
    </>
  )
}
