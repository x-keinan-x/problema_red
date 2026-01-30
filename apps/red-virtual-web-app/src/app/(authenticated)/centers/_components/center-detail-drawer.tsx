'use client'

import { Info, Loader2, X } from 'lucide-react'

import {
  Drawer,
  DrawerContent,
  Button,
  H1,
  DrawerHeader,
  DrawerClose,
  Card,
  CardHeader,
  CardContent,
  H2,
  H3,
  P,
  Separator,
  KeyValuePair,
} from 'ui'

interface CenterDetailDrawerProps {
  title: string
  open: boolean
  onOpenChange: (open: boolean) => void
  data?: KeyValuePair[]
  loading?: boolean
}

export function CenterDetailDrawer({
  title,
  open,
  onOpenChange,
  data,
  loading,
}: CenterDetailDrawerProps) {
  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="gap-4 rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <Info size={20} />
              <H1 className="text-lg font-semibold">{title}</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <Card className="gap-5 p-5">
          <CardHeader className="p-0">
            <H2 className="text-base font-semibold">Información</H2>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex h-40 items-center justify-center">
                <Loader2 className="size-6 animate-spin text-muted-foreground" />
              </div>
            ) : (
              data && Array.from({ length: Math.ceil(data.length / 2) }).map((_, rowIndex) => {
                const firstItem = data[rowIndex * 2]
                const secondItem = data[rowIndex * 2 + 1]
                
                return (
                  <div key={rowIndex}>
                    <Separator className="w-full" orientation="horizontal" />
                    <div className="flex flex-row items-center gap-6 py-4">
                      <div className="flex flex-1 flex-row items-center gap-3">
                        <span className="w-1/3">
                          <H3 className="text-sm font-semibold text-secondary-foreground">
                            {firstItem?.label || ''}
                          </H3>
                        </span>
                        <P className="text-sm">{firstItem?.value || ''}</P>
                      </div>
                      
                      {secondItem && (
                        <div className="flex flex-1 flex-row items-center gap-3">
                          <span className="w-1/3">
                            <H3 className="text-sm font-semibold text-secondary-foreground">
                              {secondItem.label}
                            </H3>
                          </span>
                          <P className="text-sm">{secondItem.value}</P>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })
            )}
          </CardContent>
        </Card>
      </DrawerContent>
    </Drawer>
  )
}
