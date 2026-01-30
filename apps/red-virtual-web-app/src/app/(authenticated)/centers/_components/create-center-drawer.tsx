'use client'

import { Plus, X } from 'lucide-react'
import { useState } from 'react'

import { Drawer, DrawerContent, DrawerHeader, DrawerClose, Button, H1, useAlertContext } from 'ui'

import { createCenterAction } from '../_actions/create-center.action'
import { transformFormDataToActionParams } from '../_utils/form-data-to-action-params'
import { CenterDataFormSchema } from './edit-center-drawer/center-data-schema'
import { CreateCenterForm } from './forms/create-center-form'

interface CreateCenterDrawerProps {
  socialOrganizationId: string
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CreateCenterDrawer({ socialOrganizationId, open, onOpenChange }: CreateCenterDrawerProps) {
  const [loading, setLoading] = useState(false)
  const { showError, showSuccess } = useAlertContext()

  const handleSubmit = async (formData: CenterDataFormSchema) => {
    try {
      setLoading(true)
      
      const actionParams = transformFormDataToActionParams(formData)
      
      const result = await createCenterAction({
        socialOrganizationId,
        ...actionParams
      })

      if (result.success) {
        onOpenChange(false)
        showSuccess('Centro creado exitosamente','El centro ha sido creado exitosamente')
      } else {
        showError('Error al crear el centro', result.message)
      }
    } catch {
      showError('Error al crear el centro', 'No se pudo crear el centro')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <Plus size={20} />
              <H1 className="text-lg font-semibold">Crear Nuevo Centro</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <CreateCenterForm
          onSubmit={handleSubmit}
          onCancel={() => onOpenChange(false)}
          loading={loading}
        />
      </DrawerContent>
    </Drawer>
  )
}
