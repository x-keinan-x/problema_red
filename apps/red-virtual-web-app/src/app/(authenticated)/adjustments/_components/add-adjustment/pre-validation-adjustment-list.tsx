'use client'

import { AdjustmentType } from 'domain-clean/enums'
import { useRouter } from 'next/navigation'
import { Dispatch, SetStateAction, useState } from 'react'

import { Button, Card, CardContent, CardHeader, H2, useAlertContext } from 'ui'

import { createInventoryAdjustmentGroupAction } from '../../_action/create-inventory-adjustment-group.action'
import { InventoryAdjustmentPreValidationColumns } from '../inventory-adjustment-pre-validation-list.columns'
import InventoryAdjustmentPreValidationListTable from '../inventory-adjustment-pre-validation-list.table'

interface PreValidationAdjustmentListProps {
  title: string
  preValidationRows: InventoryAdjustmentPreValidationColumns[]
  setPreValidationRows: Dispatch<SetStateAction<InventoryAdjustmentPreValidationColumns[]>>
  isNegativeAdjustment?: boolean
}

export function PreValidationAdjustmentList({
  title,
  preValidationRows,
  setPreValidationRows,
  isNegativeAdjustment = true,
}: PreValidationAdjustmentListProps) {
  const [isValidating, setIsValidating] = useState(false)
  const router = useRouter()

  const { showError, showSuccess } = useAlertContext()

  const handleRemovePreValidationRow = (idToRemove: string) => {
    setPreValidationRows((prev) =>
      prev.filter((row) => row.warehouseInventoryItemId !== idToRemove),
    )
  }

  const onValidation = async () => {
    setIsValidating(true)
    try {
      const { success, message } = await createInventoryAdjustmentGroupAction(
        preValidationRows,
        isNegativeAdjustment ? AdjustmentType.NEGATIVE : AdjustmentType.POSITIVE,
      )

      if (!success) {
        showError(message)

        return
      }
      showSuccess('Grupo de ajustes creado exitosamente')
      setPreValidationRows([])
      router.refresh()
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Ha ocurrido un error inesperado'
      showError(message)
    } finally {
      setIsValidating(false)
    }
  }

  return (
    <>
      <Card className="gap-5 p-5">
        <CardHeader>
          <div className="flex flex-row justify-between">
            <H2>{title}</H2>
            <Button
              variant="primary"
              onClick={onValidation}
              loading={isValidating}
              disabled={isValidating}
            >
              Validar
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <InventoryAdjustmentPreValidationListTable
            data={preValidationRows}
            handleRemovePreValidationRow={handleRemovePreValidationRow}
          />
        </CardContent>
      </Card>
    </>
  )
}
