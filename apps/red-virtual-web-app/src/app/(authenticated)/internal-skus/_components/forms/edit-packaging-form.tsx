'use client'

import { PackagingInput } from 'database/schema'
import { Packaging } from 'domain-clean/packaging/packaging.entity'
import { X } from 'lucide-react'

import { Button, Card, CardContent, CardHeader, H2, Separator } from 'ui'

import { updatePackagingAction } from '../../_actions/update-packaging.action'
import { PackagingForm } from './packaging-form'

interface EditPackagingFormProps {
  internalSkuDetailId: string
  onOpenChange?: (open: boolean) => void
  packaging?: Packaging
}

export const EditPackagingForm = ({
  internalSkuDetailId,
  onOpenChange,
  packaging,
}: EditPackagingFormProps) => {
  const wrappedSubmit = async (data: PackagingInput) => {
    if (!packaging?.id) throw new Error('No se encontró el id del embalaje')

    return updatePackagingAction({
      ...data,
      id: packaging?.id,
    })
  }

  return (
    <Card className="gap-5 p-5">
      <CardHeader className="p-0">
        <div className="flex flex-col gap-5">
          <div className="flex flex-row justify-between">
            <H2 className="text-base font-semibold">Editar Embalaje</H2>
            <Button variant="link">
              <X size={20} onClick={() => onOpenChange?.(false)} />
            </Button>
          </div>
          <Separator />
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <PackagingForm
          isEdit
          handleOnSubmit={wrappedSubmit}
          internalSkuDetailId={internalSkuDetailId}
          onOpenChange={onOpenChange}
          defaultValues={{ ...packaging, displayId: String(packaging?.displayId) }}
        />
      </CardContent>
    </Card>
  )
}
