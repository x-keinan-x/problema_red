import { Family } from 'database/schema'

export const familyColumnsMapper: Record<keyof Family, string> = {
  id: 'ID',
  displayId: 'Código',
  name: 'Nombre',
  isFood: 'Es Alimento',
  description: 'Descripción',
  recoveryRate: 'Tasa de Recuperación',
  assignmentModel: 'Modelo de Asignación',
  requiresSize: 'Requiere Tamaño',
  payrollQuestion: 'Pregunta Nómina',
  minAge: 'Edad Mínima',
  maxAge: 'Edad Máxima',
  gender: 'Género',
  isActive: 'Activo',
  deletedAt: 'Fecha de Eliminación',
  deletedBy: 'Eliminado por',
  deletedReason: 'Razón de Eliminación',
  createdAt: 'Fecha de Creación',
  updatedAt: 'Fecha de Actualización',
}
