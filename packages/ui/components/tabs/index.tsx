import * as React from 'react'

import { cn } from 'ui/lib/utils'

import { Card } from '../card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './content'

export interface TabItem {
  value: string
  label: string
  content?: React.ReactNode
  onClick?: () => void
}

interface NavigationTabProps {
  tabs: TabItem[]
  defaultValue?: string
  value?: string
  onValueChange?: (value: string) => void
  className?: string
}

export function NavigationTab({
  tabs,
  defaultValue,
  value,
  onValueChange,
  className,
}: NavigationTabProps) {
  return (
    <div className={cn('flex w-full flex-col gap-6', className)}>
      <Tabs
        defaultValue={defaultValue ?? tabs[0]?.value}
        value={value}
        onValueChange={onValueChange}
      >
        <TabsList>
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} onClick={tab.onClick}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map((tab) =>
          tab.content ? (
            <TabsContent key={tab.value} value={tab.value} className="mt-2">
              <Card className="border-transparent px-[4px] py-5">{tab.content}</Card>
            </TabsContent>
          ) : null,
        )}
      </Tabs>
    </div>
  )
}
