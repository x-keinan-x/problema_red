'use client'

import { AlertCircle, ArrowUpRight, Box, CheckCircle, LucideIcon, Truck } from 'lucide-react'
import * as React from 'react'

import { Button } from 'ui'

type IconType = 'truck' | 'alertCircle' | 'box' | 'checkCircle'

const iconMap: Record<IconType, LucideIcon> = {
  truck: Truck,
  alertCircle: AlertCircle,
  box: Box,
  checkCircle: CheckCircle,
}

interface AdminStatCardProps {
  value: string | number
  description: string
  iconType: IconType
  href?: string
}

export const AdminStatCard = ({ value, description, iconType, href }: AdminStatCardProps) => {
  const Icon = iconMap[iconType]

  return (
    <div className="flex min-w-[280px] flex-1 flex-col items-start gap-4 rounded-md border bg-white p-6">
      <div className="flex h-10 w-full items-center justify-between">
        <div className="flex size-10 shrink-0 items-center justify-center gap-2.5 rounded-md bg-foreground">
          <Icon className="size-4 text-white" />
        </div>
        {href ? (
          <Button variant="ghost" size="sm" className="size-10 shrink-0 rounded-md p-0" href={href}>
            <ArrowUpRight className="size-4" />
          </Button>
        ) : (
          <Button variant="ghost" size="sm" className="size-10 shrink-0 rounded-md p-0" disabled>
            <ArrowUpRight className="size-4" />
          </Button>
        )}
      </div>
      <div className="flex w-full flex-col items-start gap-2">
        <div className="flex shrink-0 items-center justify-center">
          <p className="text-base font-semibold leading-6 text-foreground">{value}</p>
        </div>
        <div className="flex shrink-0 items-center justify-center">
          <p className="text-sm font-normal leading-5 text-secondary-foreground">{description}</p>
        </div>
      </div>
    </div>
  )
}
