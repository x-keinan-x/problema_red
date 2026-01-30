export const dynamic = 'force-dynamic'

import { Breadcrumb, SubHeader } from 'ui'

import { CreateOSForm } from '../_components/forms/create-os-form'
import { getDescriptionsFetcher } from '../../../_fetchers/get-descriptions.fetcher'

export default async function CreateSocialOrganizationPage() {
  const descriptionsData = await getDescriptionsFetcher()
  const descriptions = descriptionsData.map(
    (desc: { id: string; label: string; createdAt?: string; updatedAt?: string | null }) => ({
      id: desc.id,
      label: desc.label,
    }),
  )

  const breadcrumbItems = [
    { title: 'Organizaciones Sociales', href: '/os' },
    { title: 'Listado de Organizaciones Sociales', href: '/os' },
    { title: 'Agregar', href: '/os/create' },
    { title: 'Ficha Organización Social' },
  ]

  return (
    <>
      <header className="w-full border-b bg-secondary-background/50 py-3 pl-8 pr-5">
        <Breadcrumb items={breadcrumbItems} />
      </header>
      <div className="flex flex-col gap-3 px-8 py-6">
        <SubHeader
          title="Ficha Organización Social - Nueva Organización Social"
        />
        <CreateOSForm descriptions={descriptions} />
      </div>
    </>
  )
}
