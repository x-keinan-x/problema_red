'use client'

import { useTransition } from 'react'

import { useAlertContext } from 'ui'
import { SelectWithSearch } from 'ui/components/select-with-search'

import { addCentersToGroupAction } from '../../center-groups/_actions/add-centers-to-group.action'

interface CenterGroupSelectCellProps {
  centerId: string
  currentGroupId?: string
  options: { value: string; label: string }[]
}

export const CenterGroupSelectCell = ({
  centerId,
  currentGroupId,
  options,
}: CenterGroupSelectCellProps) => {
  const [isPending, startTransition] = useTransition()
  const { showSuccess, showError } = useAlertContext()

  const handleValueChange = async (value: string) => {
    if (value === currentGroupId) return

    startTransition(async () => {
      const result = await addCentersToGroupAction({
        centerGroupId: value,
        centerIds: [centerId],
      })

      if (!result.success) {
        showError('Error al asignar grupo', result.message)
      } else {
        showSuccess('Cambios guardados', result.message)
      }
    })
  }

  return (
    <SelectWithSearch
      options={options}
      value={currentGroupId}
      onValueChange={handleValueChange}
      placeholder="Seleccionar..."
      disabled={isPending}
      className="w-[150px]"
    />
  )
}
