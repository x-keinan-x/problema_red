'use client'

import { Info, Loader2, X } from 'lucide-react'

import {
  Drawer,
  DrawerContent,
  Button,
  H1,
  DrawerHeader,
  CardHeader,
  Card,
  H2,
  CardContent,
  H3,
  P,
  Separator,
  DrawerClose,
  KeyValuePair,
} from 'ui'
import ConfirmCoordinates from 'ui/components/maps/confirm-coordinates'

interface SocialOrganizationInfoDrawerProps {
  title: string
  open: boolean
  onOpenChange: (open: boolean) => void
  data?: KeyValuePair[]
  loading?: boolean
  coordinates?: { lat: number; lng: number } | null
}

export function SocialOrganizationInfoDrawer({
  title,
  open,
  onOpenChange,
  data,
  loading,
  coordinates,
}: SocialOrganizationInfoDrawerProps) {
  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="flex max-h-screen flex-col gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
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
              data?.map((rowInfo) => (
                <>
                  <Separator className="w-full group-last:hidden" orientation="horizontal" />
                  <div className="flex flex-row items-center gap-3 py-4">
                    <span className="w-1/5">
                      <H3 className="font-semibold text-secondary-foreground">{rowInfo.label}</H3>
                    </span>
                    <P className="text-sm">{rowInfo.value}</P>
                  </div>
                </>
              ))
            )}
          </CardContent>
        </Card>
        {coordinates && (
          <Card className="gap-5 p-5">
            <CardHeader className="p-0">
              <H2 className="text-base font-semibold">Ubicación</H2>
            </CardHeader>
            <CardContent className="p-0">
              <ConfirmCoordinates
                defaultCoords={coordinates}
                mapHeight={250}
                draggable={false}
              />
            </CardContent>
          </Card>
        )}
      </DrawerContent>
    </Drawer>
  )
}
