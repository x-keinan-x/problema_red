import { ComplementaryGroup } from 'database/schema'

export const complementaryGroupColumnsMapper: Record<
  keyof ComplementaryGroup,
  string
> = {
  id: 'ID',
  displayId: 'Número de Grupo',
  name: 'Nombre',
  createdAt: 'Fecha de Creación',
  updatedAt: 'Fecha de Actualización',
  deletedAt: 'Fecha de Eliminación',
  deletedBy: 'Eliminado por',
  deletedReason: 'Razón de Eliminación'
}
