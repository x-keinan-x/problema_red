'use client'

import * as Popover from '@radix-ui/react-popover'
import { ChevronRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FC, useEffect, useState } from 'react'
import { CurrentUserData } from 'src/app/_fetchers/get-current-user.fetcher'

import {
  RequirePermission,
  Sidebar as UiSidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  H2,
  P,
} from 'ui'
import { cn } from 'ui/lib/utils'

import { primarySections, secondarySections } from './sections'
import { UserPopoverButton } from './user-section'

const SIDEBAR_ICON_CLASS = 'size-4'
const SIDEBAR_SEARCH_ICON_CLASS = 'text-primary'

export const Sidebar: FC<{ currentUser: CurrentUserData }> = ({ currentUser }) => {
  const pathname = usePathname()
  const [openKey, setOpenKey] = useState<string | null>(null)

  useEffect(() => {
    setOpenKey(null)
  }, [pathname])

  const isActive = (url: string) => pathname === url || pathname.startsWith(url)

  return (
    <UiSidebar collapsible="icon" className="bg-primary">
      <SidebarHeader className="inline-flex h-16 items-center justify-center p-2">
        <Link href="/" key="logo">
          <Image
            src="/assets/rda-white-logo.png"
            width={36}
            height={36}
            alt="Picture of the author"
          />
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="items-center gap-[32px]">
              <div className="flex flex-col gap-[13px]">
                {primarySections.map((section) => {
                  const Icon = section.icon

                  return section.items ? (
                    <RequirePermission required={section.requiredPermission} key={section.key}>
                      <Popover.Root
                        open={openKey === section.key}
                        onOpenChange={(o) => setOpenKey(o ? section.key : null)}
                      >
                        <Popover.Trigger asChild>
                          <SidebarMenuButton
                            aria-label={section.label}
                            tooltip={section.label}
                            className="justify-center"
                            isActive={isActive(section.url)}
                          >
                            <Icon className={SIDEBAR_ICON_CLASS} />
                          </SidebarMenuButton>
                        </Popover.Trigger>

                        <Popover.Content
                          side="right"
                          align="start"
                          sideOffset={16}
                          onCloseAutoFocus={(e) => e.preventDefault()}
                          className="
                          m-[8px] h-screen max-h-[calc(100vh-16px)] w-[calc(var(--sidebar-popover-width)*1px)] overflow-hidden rounded-xl
                          bg-[hsl(var(--primary))] text-[hsl(var(--white))]
                          shadow-xl ring-1 ring-[hsl(var(--sidebar-border))]
                          "
                        >
                          <div className="flex justify-center border-b border-[hsl(var(--sidebar-border))] px-4 pb-3 pt-5">
                            <H2 className="text-border">{section.label}</H2>
                          </div>

                          <div className="gap-1.5 pt-5">
                            {section.items.map((it) => (
                              <Link
                                key={it.title}
                                href={it.url}
                                onClick={() => setOpenKey(null)}
                                className={`
                                flex items-center justify-between gap-2 px-4 py-2 text-sm
                                hover:bg-[hsl(var(--sidebar-accent))]
                                hover:text-[hsl(var(--sidebar-accent-foreground))]
                                `}
                              >
                                <P className="truncate text-sm text-border">{it.title}</P>
                                <ChevronRight size={16} className="text-border" />
                              </Link>
                            ))}
                          </div>
                        </Popover.Content>
                      </Popover.Root>
                    </RequirePermission>
                  ) : (
                    <RequirePermission required={section.requiredPermission} key={section.key}>
                      <SidebarMenuButton
                        aria-label={section.label}
                        tooltip={section.label}
                        className="justify-center"
                        isActive={section.url === '/' ? pathname === '/' : isActive(section.url)}
                      >
                        <Link href={section.url}>
                          <Icon className={SIDEBAR_ICON_CLASS} />
                        </Link>
                      </SidebarMenuButton>
                    </RequirePermission>
                  )
                })}
              </div>
              {secondarySections.map((section) => {
                const Icon = section.icon

                return (
                  <RequirePermission required={section.requiredPermission} key={section.key}>
                    <SidebarMenuButton
                      key={section.key}
                      aria-label={section.label}
                      tooltip={section.label}
                      className="justify-center"
                      isActive={isActive(section.url)}
                    >
                      <Link href={section.url}>
                        <Icon
                          className={cn(
                            SIDEBAR_ICON_CLASS,
                            section.key === 'search' && SIDEBAR_SEARCH_ICON_CLASS,
                          )}
                        />
                      </Link>
                    </SidebarMenuButton>
                  </RequirePermission>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="mb-[16px] flex items-center justify-center gap-2">
        <UserPopoverButton currentUser={currentUser} />
      </SidebarFooter>
    </UiSidebar>
  )
}
