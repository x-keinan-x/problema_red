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
import { useEffect, useState, useMemo, useRef } from 'react'

import { cn } from 'ui/lib/utils'

import { Card, CardContent } from '../card'
import { Skeleton } from '../skeletons/skeleton'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../table'
import { Small } from '../typography'
import { Pagination } from './pagination'
import { SearchInput, SearchInputProps } from './search-input'
import { SortingButton } from './sorting-button'

interface DataTableProps<TData, TValue> {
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
    valueMapper?: Record<string, string>
    getClassNameByText?: (text: string) => string
    orderedValues?: string[]
  }
  tableMinWidthClass?: string
  border?: boolean
}

function stickyRightShadowClass(
  stickySide: 'right' | 'left' | undefined,
  showRightShadow: boolean,
) {
  if (stickySide !== 'right' || !showRightShadow) return null

  return cn(
    'relative',
    'before:absolute before:top-0 before:left-[-12px]',
    'before:h-full before:w-3',
    'before:bg-gradient-to-l before:from-black/10 before:to-transparent',
    'before:pointer-events-none',
  )
}

export type DataTableColumnDef<TData> = ColumnDef<TData, unknown>

export function DataTable<TData, TValue>({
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
  tableMinWidthClass = 'min-w-[1000px]',
  border = true,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>(
    Object.fromEntries(hiddenColumns.map((col) => [col, false])),
  )
  const [rowSelection, setRowSelection] = useState({})
  const scrollRef = useRef<HTMLDivElement>(null)
  const [showRightShadow, setShowRightShadow] = useState(false)

  const columnIds = useMemo(() => columns.map((col) => col.id).join(','), [columns])
  const hiddenColumnsString = useMemo(() => hiddenColumns.join(','), [hiddenColumns])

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

      return
    }
  }

  const presentValues = legend
    ? legend.orderedValues
      ? new Set(
          legend.orderedValues
            .filter((value) =>
              table.getRowModel().rows.some((r) => {
                const rowValue = r.getValue(legend.valueKey) as string

                return rowValue === value
              }),
            )
            .map((value) => legend.valueMapper?.[value] ?? value)
            .filter(Boolean),
        )
      : new Set(
          table
            .getRowModel()
            .rows.map((r) => {
              const value = r.getValue(legend.valueKey) as string

              return legend.valueMapper?.[value] ?? value
            })
            .filter(Boolean),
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
      columns.forEach((col) => {
        if (col.id) {
          newVisibility[col.id] = true
        }
      })
      hiddenColumns.forEach((col) => {
        newVisibility[col] = false
      })

      return newVisibility
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [columnIds, hiddenColumnsString])

  // Measure whether there still exists content to the right of the viewport
  // We use requestAnimationFrame instead of debounce/throttle,
  // because this handler is tied to visual scroll feedback (shadow hint)
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    let rafId: number | null = null

    const updateShadow = () => {
      const hasMoreContent = el.scrollLeft + el.clientWidth < el.scrollWidth - 1
      setShowRightShadow((prev) => (prev === hasMoreContent ? prev : hasMoreContent))
    }

    const handleScrollResize = () => {
      if (rafId !== null) return

      rafId = requestAnimationFrame(() => {
        rafId = null
        updateShadow()
      })
    }

    updateShadow()

    el.addEventListener('scroll', handleScrollResize)
    window.addEventListener('resize', handleScrollResize)

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId)
      }
      el.removeEventListener('scroll', handleScrollResize)
      window.removeEventListener('resize', handleScrollResize)
    }
  }, [data, columns])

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
      <div className={cn('rounded-md bg-white', border ? 'border' : '')}>
        <Table scrollRef={scrollRef} className={tableMinWidthClass}>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header, index) => {
                  const stickySide = header.column.columnDef.meta?.sticky
                  const stickyOffset = header.column.columnDef.meta?.stickyOffset
                  const borderLeft = header.column.columnDef.meta?.borderLeft
                  const sortBy = header.column.columnDef.meta?.sortBy

                  return (
                    <TableHead
                      key={header.id}
                      className={cn(
                        {
                          'pl-4': index === 0,
                          'bg-background': stickySide,

                          'before:absolute before:top-0 before:left-0 before:w-px before:h-full before:bg-border before:content-[""]':
                            borderLeft,
                          'hover:bg-muted/50': !!sortBy,
                        },
                        stickyRightShadowClass(stickySide, showRightShadow),
                        sortBy && 'cursor-pointer select-none',
                      )}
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
                      {header.isPlaceholder ? null : sortBy ? (
                        <SortingButton sortBy={sortBy}>
                          {flexRender(header.column.columnDef.header, header.getContext())}
                        </SortingButton>
                      ) : (
                        flexRender(header.column.columnDef.header, header.getContext())
                      )}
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
                  table.getRowModel().rows.map((row, rowIndex) => (
                    <TableRow
                      key={row.id}
                      className={baseRedirectUrl && 'cursor-pointer'}
                      data-state={row.getIsSelected() && 'selected'}
                      onClick={() => onRowClick?.(row)}
                    >
                      {row.getVisibleCells().map((cell, index) => {
                        const stickySide = cell.column.columnDef.meta?.sticky
                        const stickyOffset = cell.column.columnDef.meta?.stickyOffset
                        const meta = cell.column.columnDef.meta as { rowSpan?: boolean }
                        const rowSpan = meta?.rowSpan
                        const value = legend ? (row.getValue(legend.valueKey) as string) : undefined

                        if (rowSpan && rowIndex > 0) {
                          return null
                        }

                        const totalRows = table.getRowModel().rows.length
                        const actualRowSpan = rowSpan && rowIndex === 0 ? totalRows : undefined

                        return (
                          <TableCell
                            key={cell.id}
                            rowSpan={actualRowSpan}
                            className={cn(
                              {
                                [legend?.getValueToClassName[value ?? ''] ?? '']:
                                  index === 0 && value,
                                'pl-4': index === 0,
                                'whitespace-nowrap': true,
                                'bg-background': stickySide,
                              },
                              stickyRightShadowClass(stickySide, showRightShadow),
                            )}
                            style={
                              stickySide && {
                                position: 'sticky',
                                [stickySide as 'left' | 'right']: `${stickyOffset}px`,
                                zIndex: 10,
                                maxWidth: cell.column.columnDef.size,
                                width: cell.column.columnDef.size,
                              }
                            }
                          >
                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                          </TableCell>
                        )
                      })}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={columns.length}
                      className="h-24 text-center text-neutral-600"
                    >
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
      {legend && Array.from(presentValues).length > 0 && legend.valueMapper && (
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
