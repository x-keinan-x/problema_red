import { LucideIcon } from 'lucide-react'

import { Card, CardContent, Small } from 'ui'

export interface StatItem {
  title: string
  value: number | string
  color?: string
  hasIcon?: boolean
  icon?: LucideIcon
}

interface StatBadgesRowProps {
  items: StatItem[]
}

export function StatBadgesRow({ items }: StatBadgesRowProps) {
  return (
    <div className="flex flex-row flex-wrap gap-x-8 gap-y-5">
      {items.map((item, index) => {
        const Icon = item.icon

        return (
          <Card key={index} className="w-fit px-3 py-2">
            <CardContent
              className={`
                relative leading-none 
                before:absolute before:inset-y-0 before:left-0 before:w-1 
                before:content-[''] 
                ${item.color ? `before:${item.color} pl-3` : ''}
              `}
            >
              <div className="flex flex-row items-center gap-1">
                {item.hasIcon && Icon ? <Icon size={12} /> : null}
                <Small>
                  {item.title}: {item.value}
                </Small>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
