'use client'

import { NotificationStatus } from 'domain-clean/enums'
import { User } from 'lucide-react'

import { Card, CardContent, P } from 'ui'

interface NotificationCardProps {
  title: string
  content: string
  dateTime: string
  status: NotificationStatus
}

export function NotificationCard({ title, content, dateTime, status }: NotificationCardProps) {
  return (
    <Card className="p-3">
      <CardContent>
        <div className="flex flex-row items-start justify-between">
          <div className="flex min-w-0 flex-row items-center gap-3">
            <div className="rounded-3xl border border-border-secondary bg-secondary-background p-2">
              <User size={18} />
            </div>
            <div className="flex flex-col gap-2">
              <P className="break-words text-xs font-semibold">{title}</P>
              <P className="break-words text-xs font-normal">{content}</P>
            </div>
          </div>

          <div className="flex shrink-0 flex-row items-center gap-1 whitespace-nowrap">
            {status === NotificationStatus.SENT && (
              <div className="size-2 rounded-3xl bg-secondary" />
            )}
            <P className="text-xs font-extralight">{dateTime}</P>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
