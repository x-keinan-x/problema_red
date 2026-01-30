'use client'

import {
  DndContext,
  closestCenter,
  DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { SortableContext, arrayMove, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { ColumnDef, flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table'
import { useEffect, useState } from 'react'

import { Small, Card, CardContent } from 'ui'

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../table'
import { SortableRow } from './sortable-row'

interface DraggableDataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  onDragEnd?: (newData: TData[]) => void
  onChangedIdsChange?: (changedIds: string[]) => void
}

export function DraggableDataTable<TData extends { id: string }, TValue>({
  columns,
  data,
  onDragEnd,
  onChangedIdsChange,
}: DraggableDataTableProps<TData, TValue>) {
  const [items, setItems] = useState(data)
  const [changedIds, setChangedIds] = useState<Set<string>>(new Set())

  const table = useReactTable({
    data: items,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  const sensors = useSensors(useSensor(PointerSensor))

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (!over || active.id === over.id) return

    const oldIndex = items.findIndex((item) => item.id === active.id)
    const newIndex = items.findIndex((item) => item.id === over.id)

    const reordered = arrayMove(items, oldIndex, newIndex)
    setItems(reordered)

    const newChangedIds = new Set(changedIds)
    const activeId = String(active.id)
    newChangedIds.add(activeId)
    setChangedIds(newChangedIds)

    onDragEnd?.(reordered)
  }

  useEffect(() => {
    onChangedIdsChange?.(Array.from(changedIds))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [changedIds])

  return (
    <div className="flex h-[80vh] flex-col overflow-hidden">
      <div className="flex-1 overflow-auto rounded-md border bg-white">
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={items.map((i) => i.id)} strategy={verticalListSortingStrategy}>
            <Table className="min-w-full">
              <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <TableHead key={header.id}>
                        {flexRender(header.column.columnDef.header, header.getContext())}
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>

              <TableBody>
                {table.getRowModel().rows.map((row) => (
                  <SortableRow
                    key={row.id}
                    id={row.original.id}
                    isChanged={changedIds.has(row.original.id)}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </SortableRow>
                ))}
              </TableBody>
            </Table>
          </SortableContext>
        </DndContext>
      </div>

      {changedIds.size > 0 && (
        <div className="sticky bottom-0 z-10 bg-white p-2 shadow-inner">
          <Card key="legend" className="w-fit px-3 py-2">
            <CardContent>
              <Small className='relative pl-3 leading-none before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-secondary before:content-[""]'>
                Columnas con cambio de posición
              </Small>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
