'use client'

import { ExportableEntity } from 'domain-clean/enums'
import { Download } from 'lucide-react'
import { useState } from 'react'
import { base64ToFile } from 'utils'

import { Button, useAlertContext, useFilters } from 'ui'

import { exportToExcelAction } from './_actions/export-to-excel.action'
import { downloadFile } from './_utils/download-file'

interface ExportToExcelButtonProps {
  entity: ExportableEntity
  filters?: Record<string, unknown>
}

export const ExportToExcelButton = ({
  entity,
  filters: externalFilters,
}: ExportToExcelButtonProps) => {
  const [isLoading, setIsLoading] = useState(false)
  const { showError } = useAlertContext()
  const { getAllFilters } = useFilters()

  const handleExport = async () => {
    setIsLoading(true)

    try {
      const filters = externalFilters || getAllFilters()
      const result = await exportToExcelAction({ entity, filters })

      if (!result.success || !result.data) {
        showError('Error al exportar archivo', result.message)

        return
      }

      const file = base64ToFile(result.data.content, result.data.filename, result.data.type)
      downloadFile(file)
    } catch (error) {
      showError(error instanceof Error ? error.message : 'Error al exportar archivo')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button
      onClick={handleExport}
      loading={isLoading}
      variant="secondary"
      size="default"
      className="w-fit"
      icon={<Download />}
    >
      Descargar excel
    </Button>
  )
}
