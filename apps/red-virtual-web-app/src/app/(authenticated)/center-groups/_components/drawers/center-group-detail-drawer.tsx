'use client'

import { useQueryClient } from '@tanstack/react-query'
import { Home, X } from 'lucide-react'
import { useState } from 'react'

import {
  Button,
  Card,
  CardContent,
  CardHeader,
  ConfirmDeleteDialog,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  H1,
  H2,
  NavigationTab,
  useAlertContext,
} from 'ui'

import { addCentersToGroupAction } from '../../_actions/add-centers-to-group.action'
import { removeAllCentersFromGroupAction } from '../../_actions/remove-all-centers-from-group.action'
import { removeCentersFromGroupAction } from '../../_actions/remove-centers-from-group.action'
import { AvailableCentersTable } from '../available-centers/available-centers.table'
import { CenterGroupCentersTable } from '../center-group-detail/center-group-centers.table'

interface CenterGroupDetailDrawerProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  centerGroupId?: string
  centerGroupName?: string
  mode?: 'view' | 'edit'
}

export function CenterGroupDetailDrawer({
  open,
  onOpenChange,
  centerGroupId,
  centerGroupName,
  mode = 'view',
}: CenterGroupDetailDrawerProps) {
  const { showSuccess, showError } = useAlertContext()
  const queryClient = useQueryClient()
  const [removeCentersDialogOpen, setRemoveCentersDialogOpen] = useState(false)
  const [centersToRemove, setCentersToRemove] = useState<string[]>([])
  const [isRemoveAll, setIsRemoveAll] = useState(false)

  if (!centerGroupId || !open) return null

  const invalidateQueries = () => {
    queryClient.invalidateQueries({ queryKey: ['list-centers-by-group', centerGroupId] })
    queryClient.invalidateQueries({ queryKey: ['list-paginated-centers'] })
  }

  const handleActionResult = (
    result: { success: boolean; message: string },
    successTitle: string,
    successMessage: string,
    errorTitle: string,
  ) => {
    if (result.success) {
      invalidateQueries()
      showSuccess(successTitle, successMessage)
    } else {
      showError(errorTitle, result.message)
    }
  }

  const handleAddCenters = async (centerIds: string[]) => {
    if (centerIds.length === 0) return
    
    const result = await addCentersToGroupAction({ centerGroupId, centerIds })
    const isSingle = centerIds.length === 1
    
    handleActionResult(
      result,
      isSingle ? 'Centro agregado' : 'Centros agregados',
      isSingle ? 'Centro agregado al grupo exitosamente' : `${centerIds.length} centros agregados al grupo exitosamente`,
      isSingle ? 'Error al agregar centro' : 'Error al agregar centros'
    )
  }

  const handleRemoveCenters = (centerIds: string[]) => {
    if (centerIds.length === 0) return
    setCentersToRemove(centerIds)
    setIsRemoveAll(false)
    setRemoveCentersDialogOpen(true)
  }

  const handleRemoveAllCenters = () => {
    setIsRemoveAll(true)
    setRemoveCentersDialogOpen(true)
  }

  const confirmRemoveCenters = async () => {
    let result
    
    if (isRemoveAll) {
      result = await removeAllCentersFromGroupAction(centerGroupId)
    } else {
      if (centersToRemove.length === 0) return
      result = await removeCentersFromGroupAction({ centerGroupId, centerIds: centersToRemove })
    }
    
    if (result.success) {
      invalidateQueries()
      
      if (isRemoveAll) {
        showSuccess('Centros eliminados', 'Todos los centros han sido eliminados del grupo')
      } else {
        const isSingle = centersToRemove.length === 1
        showSuccess(
          isSingle ? 'Centro eliminado' : 'Centros eliminados',
          isSingle ? 'El centro ha sido eliminado del grupo exitosamente' : `${centersToRemove.length} centros eliminados del grupo exitosamente`
        )
      }
      
      setRemoveCentersDialogOpen(false)
      setCentersToRemove([])
      setIsRemoveAll(false)
    } else {
      showError(isRemoveAll ? 'Error al eliminar centros' : 'Error al eliminar centro', result.message)
    }
  }

  const tabs = [
    {
      value: 'add',
      label: 'Agrupar',
      content: (
        <Card>
          <CardHeader className="p-0">
            <H2 className="text-base font-semibold">Agrupar</H2>
          </CardHeader>
          <CardContent>
            <AvailableCentersTable
              centerGroupId={centerGroupId}
              onAddCenter={(centerId) => handleAddCenters([centerId])}
              onAddAllCenters={handleAddCenters}
            />
          </CardContent>
        </Card>
      ),
    },
    {
      value: 'grouped',
      label: 'Centros agrupados',
      content: (
        <Card>
          <CardHeader className="p-0">
            <div className="flex items-center justify-between">
              <H2 className="text-base font-semibold">Centros agrupados</H2>
            </div>
          </CardHeader>
          <CardContent>
            <CenterGroupCentersTable
              centerGroupId={centerGroupId}
              onRemoveCenters={handleRemoveCenters}
              onRemoveAllCenters={handleRemoveAllCenters}
            />
          </CardContent>
        </Card>
      ),
    },
  ]

  return (
    <>
      <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
        <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
          <DrawerHeader>
            <div className="flex flex-row justify-between">
              <div className="flex flex-row items-center gap-2">
                <Home size={20} />
                <H1 className="text-lg font-semibold">Grupo de Centros - {centerGroupName || ''}</H1>
              </div>
              <DrawerClose asChild>
                <Button variant="link">
                  <X size={20} />
                </Button>
              </DrawerClose>
            </div>
          </DrawerHeader>

          {mode === 'view' && (
            <Card>
              <CardHeader className="p-0">
                <H2 className="text-base font-semibold">Detalle de Grupo</H2>
              </CardHeader>
              <CardContent>
                <CenterGroupCentersTable centerGroupId={centerGroupId} />
              </CardContent>
            </Card>
          )}

          {mode === 'edit' && <NavigationTab tabs={tabs} defaultValue="add" />}
        </DrawerContent>
      </Drawer>

      <ConfirmDeleteDialog
        open={removeCentersDialogOpen}
        onOpenChange={setRemoveCentersDialogOpen}
        onConfirm={confirmRemoveCenters}
        title={isRemoveAll ? '¿Eliminar todos los centros del grupo?' : '¿Eliminar centro(s) del grupo?'}
        description={isRemoveAll ? 'Esta acción eliminará todos los centros asociados al grupo. Esta acción es irreversible.' : 'Esta acción es irreversible.'}
        deletedReasonInput={false}
      />
    </>
  )
}
