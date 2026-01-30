'use client'

import React, { FC } from 'react'

import { DataTable, mapColumns, SubHeader, useAlertContext, useFilters } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { downloadCertificateAction } from '../_actions/download-certificate.action'
import { viewCertificateAction } from '../_actions/view-certificate.action'
import { ColumnFilter } from '../../_components/filters/column-filter'
import { DateRangeFilter } from '../../_components/filters/date-range-filter'
import { SearchBar } from '../../_components/filters/search-filter'
import { CertificatesColumns, getCertificatesColumns } from './certificates-list.columns'

interface CertificatesListTableProps {
  data: CertificatesColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const CertificatesListTable: FC<CertificatesListTableProps> = ({
  data,
  pagination,
}) => {
  const { getFilter } = useFilters()
  const mappedColumns = mapColumns(getCertificatesColumns())
  const { showError } = useAlertContext()

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  const handleDownloadCertificate = async (id: string) => {
    try {
      const result = await downloadCertificateAction(id)
      if (result.downloadUrl) {
        window.location.href = result.downloadUrl
      } else {
        showError('Error al descargar el certificado', result.message)
      }
    } catch (error) {
      showError(
        'Error al descargar el certificado',
        error instanceof Error ? error.message : 'Error desconocido',
      )
    }
  }

  const handleViewCertificate = async (id: string) => {
    try {
      const result = await viewCertificateAction(id)
      if (result.viewUrl) {
        window.open(result.viewUrl, '_blank')
      } else {
        showError('Error al visualizar el certificado', result.message)
      }
    } catch (error) {
      showError(
        'Error al visualizar el certificado',
        error instanceof Error ? error.message : 'Error desconocido',
      )
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <SubHeader title="Certificados Emitidos" />
          <div className="flex gap-2">
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <SearchBar className="w-[240px]" />
          <DateRangeFilter />
        </div>
        <div className="flex justify-end lg:justify-start">
          <ColumnFilter columns={mappedColumns} />
        </div>
      </div>
      <div className="overflow-x-auto">
        <DataTable<CertificatesColumns, unknown>
          columns={getCertificatesColumns(handleDownloadCertificate, handleViewCertificate)}
          data={data}
          page={pagination.currentPage}
          pageSize={pagination.pageSize}
          total={pagination.totalCount}
          loading={false}
          hiddenColumns={hiddenCols}
          hidePagination
        />
      </div>
      <CustomPagination {...pagination} />
    </div>
  )
}

export default CertificatesListTable
