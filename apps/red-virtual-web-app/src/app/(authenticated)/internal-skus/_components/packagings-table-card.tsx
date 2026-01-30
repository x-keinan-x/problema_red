'use client'

import { useState } from 'react'

import { Button, Card, CardContent, CardHeader, DataTable, H2 } from 'ui'

import { useGetPackagingFetcher } from '../_fetchers/use-get-packaging.fetcher'
import { CreatePackagingCard } from '../../entry-dispatch-guides/_components/create-packaging-card'
import { EditPackagingForm } from './forms/edit-packaging-form'
import { getPackagingColumns, PackagingColumns } from './packagings-list-column'

interface PackagingsTableCardProps {
  packagings: PackagingColumns[]
  isLoading: boolean
  internalSkuDetailId: string
}

export function PackagingsTableCard({
  packagings,
  isLoading,
  internalSkuDetailId,
}: PackagingsTableCardProps) {
  const [showPackagingForm, setShowPackagingForm] = useState(false)
  const [showEditPackagingForm, setShowEditPackagingForm] = useState(false)
  const [packagingId, setPackagingId] = useState<string>()

  const handleCreatePackagingForm = () => {
    setShowPackagingForm(true)
  }

  const handleEditPackagingForm = (id: string) => {
    setPackagingId(id)
    setShowEditPackagingForm(true)
  }

  const { data: packaging } = useGetPackagingFetcher(packagingId)

  const columns = getPackagingColumns(handleEditPackagingForm)

  return (
    <>
      {showPackagingForm && (
        <CreatePackagingCard
          internalSkuDetailId={internalSkuDetailId}
          onOpenChange={setShowPackagingForm}
        />
      )}
      <Card className="gap-5 p-5">
        <CardHeader className="p-0">
          <div className="flex flex-row justify-between">
            <div className="flex items-center justify-between">
              <H2 className="text-base font-semibold">Listado de embalaje por Sku</H2>
            </div>
            <Button
              variant="primary"
              className="text-base font-medium"
              onClick={handleCreatePackagingForm}
              disabled={showPackagingForm}
            >
              Agregar
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <DataTable
            columns={columns}
            data={packagings}
            page={1}
            pageSize={packagings.length || 10}
            total={packagings.length}
            loading={isLoading}
            hidePagination
            border={false}
          />
        </CardContent>
      </Card>
      {showEditPackagingForm && (
        <EditPackagingForm
          internalSkuDetailId={internalSkuDetailId}
          onOpenChange={setShowEditPackagingForm}
          packaging={packaging}
        />
      )}
    </>
  )
}
