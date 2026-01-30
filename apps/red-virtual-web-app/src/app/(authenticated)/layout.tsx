import { Sidebar } from '@shared-components/sidebar'
import { SidebarController } from '@shared-components/sidebar/sidebar-controller'
import { Metadata } from 'next'
import React from 'react'

import 'ui/styles/globals.css'
import { PermissionProvider } from 'ui'

import { getCurrentUserFetcher } from '../_fetchers/get-current-user.fetcher'
import { PendingPasswordWrapper } from '../_shared-components/pending-password/pending-password-wrapper'
import { NotificationPopover } from './_components/notifications/notification-popover'

export const metadata: Metadata = {
  title: 'Red Virtual Web App',
}

const AuthenticatedLayout = async ({ children }: { children: React.ReactNode }) => {
  const { data: currentUser, error, hasUnreadNotifications } = await getCurrentUserFetcher()

  if (!currentUser) {
    return (
      <div className="p-8">
        <p>Usuario no encontrado</p>
        <p>{`ERROR: ${error}`}</p>
      </div>
    )
  }
  const perms = currentUser.permissions

  return (
    <PermissionProvider permissions={perms}>
      <PendingPasswordWrapper currentUser={currentUser}>
        <SidebarController>
          <Sidebar currentUser={currentUser} />
          <main className="relative flex size-full min-w-0 flex-col overflow-hidden">
            <div className="flex flex-col py-3">
              <NotificationPopover
                userId={currentUser.id}
                hasUnreadNotifications={hasUnreadNotifications}
              />
              <hr className="border-t border-border" />
            </div>
            <div className="flex flex-col gap-5 overflow-x-hidden pb-10">{children}</div>
          </main>
        </SidebarController>
      </PendingPasswordWrapper>
    </PermissionProvider>
  )
}

export default AuthenticatedLayout
