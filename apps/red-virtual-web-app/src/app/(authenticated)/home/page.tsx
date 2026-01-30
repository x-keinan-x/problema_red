export const dynamic = 'force-dynamic'
import { centerAdminRole, socialOrganizationAdminRole } from 'domain-clean/role/role-mapping'

import { H1, P } from 'ui'

import { getCurrentUserFetcher } from '../../_fetchers/get-current-user.fetcher'
import AdminOSPage from '../os/admin/admin-os-page'

export default async function HomePage() {
  const { data: currentUser } = await getCurrentUserFetcher()

  if (currentUser) {
    const hasCenterAdminRole = currentUser.roles.some((role) => role.id === centerAdminRole)
    const hasSocialOrganizationAdminRole = currentUser.roles.some((role) => role.id === socialOrganizationAdminRole)

    if (hasCenterAdminRole || hasSocialOrganizationAdminRole) {
      return <AdminOSPage />
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-8">
      <div className="w-full max-w-md space-y-6 text-center">
        <div className="space-y-2">
          <H1>Red de Alimentos</H1>
          <P className="text-secondary-foreground">Homepage</P>
        </div>
      </div>
    </div>
  )
}
