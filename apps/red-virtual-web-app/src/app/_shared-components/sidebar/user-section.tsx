'use client'

import * as Popover from '@radix-ui/react-popover'
import { User, LogOut, UserIcon } from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

import { SidebarMenuButton, H2, P, Button, LoadingPopup } from 'ui'

import { CurrentUserData } from '../../_fetchers/get-current-user.fetcher'
import { UserDetailDrawer } from '../../(authenticated)/users/_components/user-detail-drawer'
import { logoutAction } from './_actions/logout.action'

export const UserPopoverButton = ({ currentUser }: { currentUser: CurrentUserData }) => {
  const [isHoverOpen, setIsHoverOpen] = useState(false)
  const [isClickOpen, setIsClickOpen] = useState(false)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleButtonClick = () => {
    if (isClickOpen) {
      setIsClickOpen(false)
    } else {
      setIsClickOpen(true)
      setIsHoverOpen(false)
    }
  }

  const handleLogout = async () => {
    setIsLoading(true)
    const result = await logoutAction()
    if (result.success) {
      router.push('/login')

      return
    }
    setIsLoading(false)
  }

  return (
    <Popover.Root open={isHoverOpen || isClickOpen} onOpenChange={() => {}}>
      <LoadingPopup open={isLoading} text="Cerrando sesión..." />
      <div
        onMouseEnter={() => !isClickOpen && setIsHoverOpen(true)}
        onMouseLeave={() => !isClickOpen && setIsHoverOpen(false)}
      >
        <Popover.Trigger asChild>
          <SidebarMenuButton key="user" onClick={handleButtonClick} variant="identity">
            <User />
          </SidebarMenuButton>
        </Popover.Trigger>

        <Popover.Content
          side="right"
          align="center"
          sideOffset={8}
          onCloseAutoFocus={(e) => e.preventDefault()}
          className={`
            z-[60] mb-2 ml-4 shadow-xl ring-1 ring-sidebar-border
            ${
              isClickOpen
                ? 'w-[200px] rounded-sm bg-white px-2 py-1'
                : 'w-[260px] rounded-xl bg-primary p-4 text-white'
            }
          `}
        >
          {isClickOpen ? (
            <div className="space-y-1">
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start gap-2 text-sm hover:bg-gray-100"
                onClick={() => {
                  setIsDrawerOpen(true)
                  setIsClickOpen(false)
                }}
              >
                <UserIcon className="size-4" />
                Mis datos
              </Button>

              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start gap-2 text-sm hover:bg-gray-100"
                onClick={() => {
                  handleLogout()
                  setIsClickOpen(false)
                }}
              >
                <LogOut className="size-4" />
                Cerrar Sesión
              </Button>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 border-b border-sidebar-border pb-3">
                <Image src={'/assets/rda-white-logo.png'} alt="Avatar" width={36} height={36} />
                <div className="min-w-0">
                  <H2 className="text-base leading-tight text-border">{currentUser.name}</H2>
                  <P className="truncate text-xs text-border/80">
                    {currentUser.roles[0]?.name ?? 'Sin rol asignado'}
                  </P>
                </div>
              </div>
              <div className="space-y-2 pt-3">
                <P className="truncate text-sm text-border">{currentUser.email}</P>
              </div>
            </>
          )}
        </Popover.Content>
      </div>

      <UserDetailDrawer
        userId={currentUser.id}
        open={isDrawerOpen}
        onOpenChange={setIsDrawerOpen}
        isCurrentUser={true}
        roles={currentUser.roles}
      />
    </Popover.Root>
  )
}
