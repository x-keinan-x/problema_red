'use client'

import { X } from 'lucide-react'

import { Button, Card, CardContent, CardHeader, H2, Separator } from 'ui'

import { CreatePackagingForm } from '../../internal-skus/_components/forms/create-packaging-form'

interface CreatePackagingCardProps {
  internalSkuDetailId: string
  onOpenChange?: (open: boolean) => void
}

export const CreatePackagingCard = ({
  internalSkuDetailId,
  onOpenChange,
}: CreatePackagingCardProps) => {
  return (
    <Card className="gap-5 p-5">
      <CardHeader className="p-0">
        <div className="flex flex-col gap-5">
          <div className="flex flex-row justify-between">
            <H2 className="text-base font-semibold">Agregar Embalaje</H2>
            <Button variant="link">
              <X size={20} onClick={() => onOpenChange?.(false)} />
            </Button>
          </div>
          <Separator />
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <CreatePackagingForm
          internalSkuDetailId={internalSkuDetailId}
          onOpenChange={onOpenChange}
        />
      </CardContent>
    </Card>
  )
}
