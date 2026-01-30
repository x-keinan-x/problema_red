import type { LucideProps } from 'lucide-react'
import Link from 'next/link'

import { cn } from 'ui/lib/utils'

import { P } from '../typography'
import {
  Menubar as MenubarRoot,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from './content'

export type MenuItemData = {
  id?: string
  label: string
  icon?: React.ComponentType<LucideProps>
  onClick?: () => void
  disabled?: boolean
  href?: string
}

export type MenuTriggerData = {
  id: string
  label?: string
  icon?: React.ComponentType<LucideProps>
  triggerClassName?: string
  contentClassName?: string
  items: MenuItemData[]
}

interface MenubarProps {
  data: MenuTriggerData[]
  className?: string
  iconSize?: number
}

export function Menubar({ data, className, iconSize = 24 }: MenubarProps) {
  return (
    <MenubarRoot
      className={cn('space-x-0 rounded-none border-0 bg-transparent p-0 shadow-none', className)}
    >
      {data.map((info) => {
        const TriggerIcon = info.icon

        return (
          <MenubarMenu key={info.id}>
            <MenubarTrigger
              className={cn(
                'p-1 border border-transparent data-[state=open]:bg-secondary data-[state=open]:border data-[state=open]:border-border-secondary data-[state=open]:text-white text-secondary-foreground',
                info.triggerClassName,
              )}
            >
              {TriggerIcon && (
                <TriggerIcon
                  size={iconSize}
                  className={cn(info.label ? 'mr-2' : '', !info.label && '')}
                />
              )}
            </MenubarTrigger>
            <P className="text-sm">{info.label}</P>
            <MenubarContent className={info.contentClassName} align="end">
              {info.items.map((item, i) => {
                const ItemIcon = item.icon

                if (item.href) {
                  return (
                    <MenubarItem key={item.id ?? i} asChild>
                      <Link href={item.href}>
                        {ItemIcon && <ItemIcon size={16} className="mr-2" />}
                        <P className="text-sm">{item.label}</P>
                      </Link>
                    </MenubarItem>
                  )
                }

                return (
                  <MenubarItem
                    key={item.id ?? i}
                    disabled={item.disabled}
                    onClick={(e) => {
                      e.preventDefault()
                      item.onClick?.()
                    }}
                  >
                    {ItemIcon && <ItemIcon size={16} className="mr-2" />}
                    <P className="text-sm">{item.label}</P>
                  </MenubarItem>
                )
              })}
            </MenubarContent>
          </MenubarMenu>
        )
      })}
    </MenubarRoot>
  )
}
