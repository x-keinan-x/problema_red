'use client'

import NoNotificationIcon from '@images/no-notifications.svg'
import { datetimeToNotificationFormat } from 'dates'
import { Bell, BellRing, Loader2 } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'

import { Button, Popover, PopoverTrigger, PopoverContent, H1, useAlertContext } from 'ui'

import { updateNotificationsToReadAction } from '../../_actions/notifications/update-notifications-to-read.action'
import { useListNotificationsByUserIdFetcher } from '../../_fetchers/use-list-notifications-by-user-id.fetcher'
import { NotificationCard } from './notification-card'

interface NotificationPopoverProps {
  userId: string
  hasUnreadNotifications: boolean
}

export function NotificationPopover({ hasUnreadNotifications, userId }: NotificationPopoverProps) {
  const [isOpen, setIsOpen] = useState(false)
  const { showError } = useAlertContext()
  const [showPendingNotificationsSymbol, setShowPendingNotificationsSymbol] =
    useState(hasUnreadNotifications)

  const { data: notifications, isLoading } = useListNotificationsByUserIdFetcher(userId, isOpen)

  const formattedNotifications = notifications?.map((n) => ({
    ...n,
    dateTime: datetimeToNotificationFormat(n.createdAt),
  }))

  const markAsRead = async () => {
    try {
      await updateNotificationsToReadAction(userId)
      setShowPendingNotificationsSymbol(false)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error desconocido'
      showError('Error al marcar los mensajes como leidos', message)
    }
  }
  useEffect(() => {
    if (!isOpen || isLoading || !notifications?.length) return
    markAsRead()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, isLoading, notifications?.length, userId])

  useEffect(() => {
    setShowPendingNotificationsSymbol(hasUnreadNotifications)
  }, [hasUnreadNotifications])

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open)
  }

  return (
    <Popover open={isOpen} onOpenChange={handleOpenChange}>
      <div className="flex justify-end py-3 pr-10">
        <PopoverTrigger asChild>
          <Button variant="link" size="icon">
            {showPendingNotificationsSymbol && (
              <div className="absolute right-12 top-7 size-2.5 rounded-3xl bg-secondary" />
            )}
            <Bell size={24} />
          </Button>
        </PopoverTrigger>
      </div>

      <PopoverContent align="end" className="h-[600px] w-[512px] p-5">
        <div className="flex h-full flex-col gap-4">
          <div className="flex shrink-0 flex-row items-center gap-2 pl-2">
            <BellRing size={18} />
            <H1 className="text-lg font-semibold">Notificaciones</H1>
          </div>

          <div className="flex flex-1 flex-col gap-5 overflow-y-auto pr-2">
            {isLoading ? (
              <div className="flex justify-center py-10">
                <Loader2 className="size-6 animate-spin text-muted-foreground" />
              </div>
            ) : formattedNotifications && formattedNotifications.length > 0 ? (
              formattedNotifications.map((notification, idx) => (
                <NotificationCard
                  key={idx}
                  title={notification.title}
                  content={notification.content}
                  dateTime={notification.dateTime}
                  status={notification.status}
                />
              ))
            ) : (
              <div className="flex h-full items-center justify-center">
                <div className="flex flex-col items-center gap-5">
                  <Image
                    src={NoNotificationIcon}
                    alt="no-notifications-icon"
                    width={300}
                    height={250}
                    priority
                  />
                  <H1 className="text-lg font-medium text-secondary-foreground">
                    No tienes notificaciones
                  </H1>
                </div>
              </div>
            )}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
