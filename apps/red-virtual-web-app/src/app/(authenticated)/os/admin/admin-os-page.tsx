import { H1 } from 'ui'

import { getCurrentUserFetcher } from '../../../_fetchers/get-current-user.fetcher'
import { AdminStatCard } from './_components/admin-stat-card'
import { SupplyRequestButton } from './_components/supply-request-button'
import { getAdminStatsFetcher } from './_fetchers/get-admin-stats.fetcher'
import { listUserSocialOrganizationCentersFetcher } from './_fetchers/list-user-social-organization-centers.fetcher'

export default async function AdminOSPage() {
  const { data: currentUser } = await getCurrentUserFetcher()

  if (!currentUser) {
    return null
  }

  const [centers, { data: adminStats }] = await Promise.all([
    listUserSocialOrganizationCentersFetcher(),
    getAdminStatsFetcher(),
  ])

  const centersOptions = centers.map((center) => ({
    id: center.id,
    name: center.name,
    priority: center.priority,
  }))

  const stats = [
    {
      value: adminStats.pendingRetrievalRDT.toString(),
      description: 'Pendiente de retiro - RDT',
      iconType: 'truck' as const,
      href: '/os/pending-retrieval-boxes',
    },
    {
      value: adminStats.pendingRetrievalChannel.toString(),
      description: 'Pendiente de retiro - Bodega',
      iconType: 'truck' as const,
      href: '/os/pending-retrieval-boxes?tab=warehouse',
    },
    {
      value: adminStats.surveys.toString(),
      description: 'Encuestas pendientes',
      iconType: 'alertCircle' as const,
    },
    {
      value: adminStats.rdtBoxesAvailable.toString(),
      description: 'Ofertas para ti - RDT',
      iconType: 'checkCircle' as const,
      href: '/os/rdt-boxes',
    },
    {
      value: adminStats.channelBoxes.toString(),
      description: 'Ofertas para ti - Bodega',
      iconType: 'box' as const,
      href: '/os/channel-boxes',
    },
  ]

  return (
    <div className="flex w-full flex-col gap-8 p-[30px]">
      <div className="flex w-full items-start justify-between gap-5">
        <div className="flex items-center gap-2">
          <H1 className="text-2xl font-semibold">
            {`Buen día, ${currentUser.name}`}
          </H1>
        </div>
        <div className="flex items-center gap-[29px]">
          <SupplyRequestButton centers={centersOptions} />
        </div>
      </div>
      <div className="flex w-full items-start gap-5">
        {stats.map((stat, index) => (
          <AdminStatCard
            key={`stat-${index}`}
            value={stat.value}
            description={stat.description}
            iconType={stat.iconType}
            href={stat.href}
          />
        ))}
      </div>
    </div>
  )
}
