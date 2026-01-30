'use client'

import { InventoryAdjustmentStatus } from 'domain-clean/enums'
import { CircleCheck, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useMemo, useState } from 'react'

import {
  Drawer,
  DrawerContent,
  Button,
  H1,
  DrawerHeader,
  DrawerClose,
  Card,
  CardContent,
  H2,
  Textarea,
  useAlertContext,
} from 'ui'

import { updateInventoryAdjustmentGroupStatusAction } from '../../_action/update-inventory-adjustment-group-status.action'
import { InventoryAdjustmentColumns } from '../inventory-adjustments-list.columns'
import InventoryAdjustmentListTable from '../inventory-adjustments-list.table'

interface ValidateInventoryAdjustmentGroupDrawerProps {
  title: string
  groupId: string
  data: InventoryAdjustmentColumns[]
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function ValidateInventoryAdjustmentGroupDrawer({
  title,
  groupId,
  open,
  onOpenChange,
  data,
}: ValidateInventoryAdjustmentGroupDrawerProps) {
  const [rejectedReason, setRejectedReason] = useState<string>()
  const [isLoading, setIsLoading] = useState(false)

  const router = useRouter()
  const { showError, showSuccess } = useAlertContext()

  const isReasonValid = useMemo(
    () => (rejectedReason ? rejectedReason.trim().length > 0 : false),
    [rejectedReason],
  )

  const handleUpdateInventoryAdjustmentGroupStatus = async (status: InventoryAdjustmentStatus) => {
    if (status === InventoryAdjustmentStatus.VALIDATED) {
      setRejectedReason(undefined)
    }
    if (status === InventoryAdjustmentStatus.REJECTED && !rejectedReason?.trim()) {
      return
    }
    try {
      setIsLoading(true)

      const result = await updateInventoryAdjustmentGroupStatusAction(
        groupId,
        status,
        rejectedReason,
      )

      if (!result.success) {
        showError(result.message)

        return
      }

      onOpenChange?.(false)
      showSuccess(result.message)
      router.refresh()
    } catch {
      showError('Error al cambiar el estado del grupo de ajustes')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <CircleCheck size={20} />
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
          <CardContent>
            <div className="flex flex-col gap-5">
              <H2 className="text-base">Detalle de la merma</H2>
              <InventoryAdjustmentListTable data={data} />
              <div className="flex flex-col gap-3">
                <label className="text-secondary-foreground">Ingrese motivo de rechazo</label>
                <Textarea
                  value={rejectedReason}
                  onChange={(e) => setRejectedReason(e.target.value)}
                />
                <div className="flex flex-row justify-end gap-3">
                  <Button
                    variant="secondary"
                    disabled={!isReasonValid || isLoading}
                    loading={isLoading}
                    onClick={() =>
                      handleUpdateInventoryAdjustmentGroupStatus(InventoryAdjustmentStatus.REJECTED)
                    }
                  >
                    Rechazar
                  </Button>
                  <Button
                    variant="primary"
                    disabled={isLoading}
                    loading={isLoading}
                    onClick={() =>
                      handleUpdateInventoryAdjustmentGroupStatus(
                        InventoryAdjustmentStatus.VALIDATED,
                      )
                    }
                  >
                    Aprobar
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </DrawerContent>
    </Drawer>
  )
}
