'use client'

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
  getPaginationRowModel,
  SortingState,
  getSortedRowModel,
  ColumnFiltersState,
  VisibilityState,
  getFilteredRowModel,
  Row,
} from '@tanstack/react-table'
import { ChevronDown, ChevronUp, Pencil, Phone, Truck, Users } from 'lucide-react'
import { Fragment, useEffect, useState, ReactNode, useMemo } from 'react'

import { cn } from 'ui/lib/utils'

import { KeyValuePair } from '../../types/common'
import { Button } from '../button'
import { Card, CardContent } from '../card'
import { Separator } from '../separator'
import { Skeleton } from '../skeletons/skeleton'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../table'
import { Small } from '../typography'
import { Pagination } from './pagination'
import { SearchInput, SearchInputProps } from './search-input'

interface AccordionDataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  page: number
  pageSize: number
  total: number
  loading?: boolean
  searchProps?: Omit<SearchInputProps, 'table'>[]
  hidePagination?: boolean
  baseRedirectUrl?: string
  onRowClickHandler?: (row: Row<TData>) => void
  onSelectedRowsChange?: (rows: TData[]) => void
  options?: {
    meta: Record<string, unknown>
  }
  hiddenColumns?: string[]
  legend?: {
    valueKey: string
    getValueToClassName: Record<string, string>
    valueMapper: Record<string, string>
    getClassNameByText?: (text: string) => string
  }
  getAccordionData?: (row: TData) => KeyValuePair[]
  renderAccordionContent?: (row: TData) => ReactNode
  customActionButtons?: (row: TData) => ReactNode
  extraComponent?: ReactNode
  isEditable?: boolean
}

export type AccordionDataTableColumnDef<TData> = ColumnDef<TData, unknown>

export function AccordionDataTable<TData, TValue>({
  columns,
  data,
  pageSize,
  loading,
  searchProps,
  hidePagination,
  baseRedirectUrl,
  onRowClickHandler,
  onSelectedRowsChange,
  options,
  hiddenColumns = [],
  legend,
  getAccordionData,
  renderAccordionContent,
  customActionButtons,
  extraComponent,
  isEditable = true,
}: AccordionDataTableProps<TData, TValue>) {
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>(
    Object.fromEntries(hiddenColumns.map((col) => [col, false])),
  )
  const [rowSelection, setRowSelection] = useState({})
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({})

  const memoizedColumns = useMemo(() => columns, [columns])
  const memoizedHiddenColumns = useMemo(() => hiddenColumns, [hiddenColumns])

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
    enableRowSelection: true,
    ...options,
  })

  const onRowClick = (row: Row<TData>) => {
    if (onRowClickHandler) {
      onRowClickHandler(row)
      setRowSelection({ [row.id]: !row.getIsSelected() })
    }
  }

  const toggleRowExpansion = (rowId: string) => {
    setExpandedRows((prev) => ({ [rowId]: !prev[rowId] }))
  }

  const presentValues = legend
    ? new Set(
        table.getRowModel().rows.map((r) => {
          const value = r.getValue(legend.valueKey) as string

          return legend.valueMapper[value] ?? value
        }),
      )
    : new Set()

  useEffect(() => {
    table.setPageSize(pageSize)
    table.setPageIndex(0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageSize])

  useEffect(() => {
    if (onSelectedRowsChange) {
      const selectedRows = table.getSelectedRowModel().rows.map((row) => row.original)
      onSelectedRowsChange(selectedRows)
    }
  }, [table, onSelectedRowsChange, rowSelection])

  useEffect(() => {
    setColumnVisibility((prev) => {
      const newVisibility = { ...prev }

      let hasChanges = false

      memoizedColumns.forEach((col) => {
        if (col.id && !newVisibility[col.id]) {
          newVisibility[col.id] = true
          hasChanges = true
        }
      })

      memoizedHiddenColumns.forEach((col) => {
        if (newVisibility[col] !== false) {
          newVisibility[col] = false
          hasChanges = true
        }
      })

      return hasChanges ? newVisibility : prev
    })
  }, [memoizedHiddenColumns, memoizedColumns])

  return (
    <div className="flex w-full flex-col gap-4">
      {searchProps && (
        <div className="flex flex-row flex-wrap items-center gap-2">
          {searchProps.map((searchProp) => (
            <SearchInput
              key={searchProp.valueToSearch}
              table={table}
              buttonPlaceholder={searchProp.buttonPlaceholder}
              inputPlaceholder={searchProp.inputPlaceholder}
              valueToSearch={searchProp.valueToSearch}
              type={searchProp.type}
              filters={searchProp.filters}
              className={searchProp.className}
            />
          ))}
        </div>
      )}
      <div className="rounded-md bg-white">
        <Table className="">
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header, index) => {
                  const stickySide = header.column.columnDef.meta?.sticky
                  const stickyOffset = header.column.columnDef.meta?.stickyOffset
                  const borderLeft = header.column.columnDef.meta?.borderLeft

                  return (
                    <TableHead
                      key={header.id}
                      className={cn({
                        'pl-4': index === 0,
                        'bg-background': stickySide,
                        'before:absolute before:top-0 before:left-0 before:w-px before:h-full before:bg-border before:content-[""]':
                          borderLeft,
                      })}
                      style={
                        stickySide && {
                          position: 'sticky',
                          [stickySide as 'left' | 'right']: `${stickyOffset}px`,
                          zIndex: 10,
                          maxWidth: header.column.columnDef.size,
                          width: header.column.columnDef.size,
                        }
                      }
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {!loading ? (
              <>
                {table.getRowModel().rows?.length ? (
                  table.getRowModel().rows.map((row) => (
                    <Fragment key={row.id}>
                      <TableRow
                        key={row.id}
                        className={baseRedirectUrl && 'cursor-pointer'}
                        data-state={row.getIsSelected() && 'selected'}
                        onClick={() => onRowClick?.(row)}
                      >
                        {row.getVisibleCells().map((cell, index) => {
                          const stickySide = cell.column.columnDef.meta?.sticky
                          const stickyOffset = cell.column.columnDef.meta?.stickyOffset
                          const borderLeft = cell.column.columnDef.meta?.borderLeft
                          const value = legend
                            ? (row.getValue(legend.valueKey) as string)
                            : undefined

                          return (
                            <TableCell
                              key={cell.id}
                              className={cn({
                                [legend?.getValueToClassName[value ?? ''] ?? '']:
                                  index === 0 && value,
                                'pl-4': index === 0,
                                'whitespace-nowrap': true,
                                'bg-background': stickySide,
                                'before:absolute before:top-0 before:left-0 before:w-px before:h-full before:bg-border before:content-[""]':
                                  borderLeft,
                              })}
                              style={
                                stickySide && {
                                  position: 'sticky',
                                  [stickySide as 'left' | 'right']: `${stickyOffset}px`,
                                  zIndex: 10,
                                  maxWidth: cell.column.columnDef.size,
                                  width: cell.column.columnDef.size,
                                  boxShadow:
                                    stickySide === 'right'
                                      ? '-4px 0 4px -2px rgba(0, 0, 0, 0.05)'
                                      : undefined,
                                }
                              }
                            >
                              {flexRender(cell.column.columnDef.cell, cell.getContext())}
                            </TableCell>
                          )
                        })}
                        <TableCell className="w-[50px] px-0">
                          <Button
                            variant="ghost"
                            className="p-2"
                            onClick={() => toggleRowExpansion(row.id)}
                          >
                            {expandedRows[row.id] ? <ChevronUp /> : <ChevronDown />}
                          </Button>
                        </TableCell>
                      </TableRow>
                      {expandedRows[row.id] && (getAccordionData || renderAccordionContent) && (
                        <TableRow className="hover:bg-transparent">
                          <TableCell colSpan={columns.length + 1} className="p-0">
                            <div className="p-4">
                              <Card className="w-full">
                                <CardContent>
                                  {renderAccordionContent ? (
                                    renderAccordionContent(row.original)
                                  ) : (
                                    <div className="flex flex-col gap-4">
                                      {(() => {
                                        const accordionData = getAccordionData?.(row.original) ?? []
                                        const totalRows = Math.ceil(accordionData.length / 2)
                                        const customActionButtonsResult = customActionButtons?.(
                                          row.original,
                                        )
                                        const isOddNumberOfItems = accordionData.length % 2 === 1

                                        return Array.from({ length: totalRows }).map(
                                          (_, rowIndex) => {
                                            const firstItem = accordionData[rowIndex * 2]
                                            const secondItem = accordionData[rowIndex * 2 + 1]
                                            const isLastRow = rowIndex === totalRows - 1
                                            const showActionsInline =
                                              isLastRow &&
                                              isOddNumberOfItems &&
                                              customActionButtonsResult &&
                                              !secondItem

                                            return (
                                              <div key={rowIndex}>
                                                <div className="flex flex-col gap-3">
                                                  <div className="grid grid-cols-4 items-center gap-4">
                                                    <span className="font-semibold text-secondary-foreground">
                                                      {firstItem?.label || ''}
                                                    </span>
                                                    <span className="font-normal">
                                                      {firstItem?.value || ''}
                                                    </span>
                                                    <span className="font-semibold text-secondary-foreground">
                                                      {showActionsInline
                                                        ? 'Acciones'
                                                        : secondItem?.label || ''}
                                                    </span>
                                                    <span className="font-normal">
                                                      {showActionsInline ? (
                                                        <div className="flex flex-row gap-2">
                                                          {customActionButtonsResult}
                                                        </div>
                                                      ) : (
                                                        secondItem?.value || ''
                                                      )}
                                                    </span>
                                                  </div>
                                                  {rowIndex < totalRows - 1 && <Separator />}
                                                </div>
                                              </div>
                                            )
                                          },
                                        )
                                      })()}

                                    {!customActionButtons && isEditable && (
                                      <>
                                        <Separator />
                                        <div className="grid grid-cols-4 items-center gap-4">
                                          <span className="font-semibold text-secondary-foreground">
                                            Acciones
                                          </span>
                                          <span className="font-normal">
                                            <div className="flex flex-row gap-2">
                                              <Button
                                                variant="secondary"
                                                icon={<Pencil size={16} />}
                                                className="px-2"
                                              />
                                              <Button
                                                variant="secondary"
                                                icon={<Phone size={16} />}
                                                className="px-2"
                                              />
                                              <Button
                                                variant="secondary"
                                                icon={<Users size={16} />}
                                                className="px-2"
                                              />
                                              <Button
                                                variant="secondary"
                                                icon={<Truck size={16} />}
                                                className="px-2"
                                              />
                                            </div>
                                          </span>
                                        </div>
                                      </>
                                    )}

                                    {customActionButtons &&
                                      getAccordionData &&
                                      (() => {
                                        const accordionData = getAccordionData(row.original)
                                        const isOddNumberOfItems = accordionData.length % 2 === 1

                                        return (
                                          !isOddNumberOfItems && (
                                            <>
                                              <Separator />
                                              <div className="grid grid-cols-4 items-center gap-4">
                                                <span className="font-semibold text-secondary-foreground">
                                                  Acciones
                                                </span>
                                                <span className="font-normal">
                                                  <div className="flex flex-row gap-2">
                                                    {customActionButtons(row.original)}
                                                  </div>
                                                </span>
                                              </div>
                                            </>
                                          )
                                        )
                                      })()}
                                  </div>
                                  )}
                                  {extraComponent && (
                                    <div className="mt-4">
                                      <Separator className="my-4" />
                                      {extraComponent}
                                    </div>
                                  )}
                                </CardContent>
                              </Card>
                            </div>
                          </TableCell>
                        </TableRow>
                      )}
                    </Fragment>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={columns.length} className="h-24 text-center">
                      Sin resultados.
                    </TableCell>
                  </TableRow>
                )}
              </>
            ) : (
              <TableRow>
                <TableCell colSpan={1} className="h-24 text-center">
                  <Skeleton className="size-12 rounded-full" />
                </TableCell>
                {columns.slice(2).map((_, index) => (
                  <TableCell key={index} className="h-24 text-center">
                    <Skeleton className="h-4 w-full" />
                  </TableCell>
                ))}
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      {legend && Array.from(presentValues).length > 0 && (
        <div className="flex flex-row gap-5">
          {Array.from(presentValues).map((valueText) => {
            const className = legend.getClassNameByText
              ? legend.getClassNameByText(valueText as string)
              : (legend.getValueToClassName[valueText as string] ?? '')

            return (
              <Card key={valueText as string} className="w-fit px-3 py-2">
                <CardContent className={cn(className, 'pl-3 leading-none')}>
                  <Small>{valueText as string}</Small>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
      {!hidePagination && <Pagination table={table} />}
    </div>
  )
}
