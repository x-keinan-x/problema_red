'use client'

import { Loader2 } from 'lucide-react'
import { useMemo, useState } from 'react'

import { Card, CardContent, DataTable, H3 } from 'ui'

import ControlledPagination from '../../_components/filters/controlled/controlled-pagination'
import { getSkusColumns, SkusColumns } from './skus-list.columns'

function SublocationTable({
  sublocationName,
  skus,
  loading,
}: {
  sublocationName: string
  skus: SkusColumns[]
  loading: boolean
}) {
  const [page, setPage] = useState<number>(1)
  const [pageSize, setPageSize] = useState<number>(5)

  const startIndex = (page - 1) * pageSize
  const endIndex = startIndex + pageSize
  const paginatedSkus = skus.slice(startIndex, endIndex)

  return (
    <div className="flex flex-col gap-3">
      <div className="w-full overflow-hidden">
        <DataTable<SkusColumns, unknown>
          columns={getSkusColumns(sublocationName)}
          data={paginatedSkus}
          page={page}
          pageSize={pageSize}
          total={skus.length}
          loading={loading}
          hidePagination
          border={false}
          tableMinWidthClass="min-w-0"
        />
      </div>
      <div className="flex justify-end pr-3">
        {skus.length > pageSize && (
          <ControlledPagination
            currentPage={page}
            totalCount={skus.length}
            pageSize={pageSize}
            setPage={setPage}
            setPageSize={setPageSize}
            showPageSizeSelector={true}
          />
        )}
      </div>
    </div>
  )
}

export function SkusListTable({ 
  data, 
  loading = false,
}: { 
  data: SkusColumns[]
  loading?: boolean
}) {
  const groupedData = useMemo(() => {
    const grouped = new Map<string, SkusColumns[]>()

    data.forEach((item) => {
      const existing = grouped.get(item.sublocationName) || []
      grouped.set(item.sublocationName, [...existing, item])
    })

    return Array.from(grouped.entries()).map(([sublocationName, skus]) => ({
      sublocationName,
      skus,
    }))
  }, [data])

  if (loading) {
    return (
      <Card className="gap-5 p-5">
        <div className="flex h-40 items-center justify-center">
          <Loader2 className="size-6 animate-spin text-gray-500" />
        </div>
      </Card>
    )
  }

  if (groupedData.length === 0) {
    return (
      <Card className="gap-5 p-5">
        <div className="flex h-40 items-center justify-center">
          <H3 className="font-normal">Sin resultados.</H3>
        </div>
      </Card>
    )
  }

  return (
    <Card className="gap-5 p-5">
      <CardContent className="p-0">
        <div className="flex flex-col gap-12">
          {groupedData.map((group) => (
            <SublocationTable
              key={group.sublocationName}
              sublocationName={group.sublocationName}
              skus={group.skus}
              loading={loading}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
