'use client'

import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

import { cn } from 'ui/lib/utils'

import { TableRow } from '../../table'

interface SortableRowProps {
  id: string
  children: React.ReactNode
  isChanged?: boolean
}

export function SortableRow({ id, children, isChanged }: SortableRowProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useSortable({
    id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    opacity: isDragging ? 0.6 : 1,
    cursor: 'grab',
  }

  return (
    <TableRow
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={cn(isChanged && 'border-l-4 border-l-secondary')}
    >
      {children}
    </TableRow>
  )
}
