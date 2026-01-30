'use client'

import { Plus } from 'lucide-react'
import { FC } from 'react'

import { Button, Card, CardContent, DataTable, H2 } from 'ui'

import { useListRecursiveModelDetailsFetcher } from '../_fetchers/use-list-recursive-model-details.fecther'
import { recursiveModelDetailDataToColumns } from '../_utils/recursive-model-detail-to-column'
import {
  getRecursiveModelDetailColumns,
  RecursiveModelDetailColumns,
} from './recursive-model-details-list.columns'

interface RecursiveModelDetailListTableProps {
  recursiveModelId?: string
  showDetailsForm?: boolean
  setShowDetailsForm?: (bool: boolean) => void
}

const RecursiveModelDetailListTable: FC<RecursiveModelDetailListTableProps> = ({
  recursiveModelId,
  showDetailsForm,
  setShowDetailsForm,
}) => {
  const { data: recursiveModelDetails } = useListRecursiveModelDetailsFetcher(recursiveModelId)

  return (
    <Card className="p-5">
      <CardContent className="p-0">
        <div className="flex flex-col gap-4">
          <div>
            <div className="flex items-center justify-between">
              <H2 className="text-base font-semibold">Listado de detalle</H2>
              <div className="flex gap-2">
                <Button
                  variant="primary"
                  disabled={showDetailsForm}
                  onClick={() => setShowDetailsForm?.(true)}
                >
                  <Plus className="size-4" />
                  Agregar
                </Button>
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <DataTable<RecursiveModelDetailColumns, unknown>
              columns={getRecursiveModelDetailColumns()}
              data={recursiveModelDetailDataToColumns(recursiveModelDetails)}
              page={1}
              pageSize={recursiveModelDetails?.length ?? 0}
              total={recursiveModelDetails?.length ?? 0}
              loading={false}
              hidePagination
              tableMinWidthClass=""
              border={false}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default RecursiveModelDetailListTable
