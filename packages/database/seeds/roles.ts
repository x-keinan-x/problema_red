import { Permission } from 'domain-clean/enums'

import { dbClient } from '../db-client'
import { roleTable, Role } from '../schema/role'

const BASE_ROLES: Role[] = [
  { id: 1, name: 'Administrador General', permissions: [Permission.SYSTEM_ALL] },
  { id: 2, name: 'Gestor OS', permissions: [] },
  { id: 3, name: 'Gestor de Oferentes', permissions: [] },
  { id: 4, name: 'Gestor de Productos', permissions: [] },
  { id: 5, name: 'Encargado de Recepción', permissions: [] },
  { id: 6, name: 'Supervisor de Recepción', permissions: [] },
  { id: 7, name: 'Gestor de Bodega', permissions: [] },
  { id: 8, name: 'Encargado de FRUVER', permissions: [] },
  { id: 9, name: 'Responsable de Asignación', permissions: [] },
  { id: 10, name: 'Gestor de Certificados', permissions: [] },
  { id: 11, name: 'Coordinador de Retiro en Tienda (RDT)', permissions: [] },
  { id: 12, name: 'Analista de Control de Gestión', permissions: [] },
  { id: 13, name: 'Encargado de Ajustes en Productos', permissions: [] },
  { id: 14, name: 'Trabajadora Social', permissions: [] },
  { id: 15, name: 'Gestor Despensas Sociales', permissions: [] },
  { id: 16, name: 'Gestor Picking', permissions: [] },
  { id: 17, name: 'Visualizador', permissions: [] },
  { id: 18, name: 'Gestor de Oferentes (Solo Lectura)', permissions: [] },
  { id: 19, name: 'Gestor de Productos (Solo Lectura)', permissions: [] },
  { id: 20, name: 'Encargado de Bodega (Solo Lectura)', permissions: [] },
  { id: 21, name: 'Responsable de Asignación (Solo Lectura)', permissions: [] },
  { id: 22, name: 'Gestor de Certificados (Solo Lectura)', permissions: [] },
  { id: 23, name: 'Coordinador de Retiro en Tienda (RDT) (Solo Lectura)', permissions: [] },
  { id: 24, name: 'Analista de Control de Gestión (Solo Lectura)', permissions: [] },
  { id: 25, name: 'Trabajadora Social (Solo Lectura)', permissions: [] },
  { id: 26, name: 'Gestor Despensas Sociales  (Solo Lectura)', permissions: [] },
  { id: 27, name: 'Gestor Picking  (Solo Lectura)', permissions: [] },
  { id: 28, name: 'Administrador Despensa Social', permissions: [] },
  {
    id: 29,
    name: 'Administrador Centro',
    permissions: [
      Permission.HOME_ROUTE,
      Permission.OS_SETTINGS_ROUTE,
      Permission.OS_RDT_BOXES_ROUTE,
      Permission.OS_CHANNEL_BOXES_ROUTE,
      Permission.OS_PENDING_BOXES_ROUTE,
      Permission.OS_HISTORICAL_BOXES_ROUTE,
      Permission.SUPERVISIONS_ROUTE,
    ],
  },
  {
    id: 30,
    name: 'Administrador OS',
    permissions: [
      Permission.HOME_ROUTE,
      Permission.OS_SETTINGS_ROUTE,
      Permission.OS_RDT_BOXES_ROUTE,
      Permission.OS_CHANNEL_BOXES_ROUTE,
      Permission.OS_PENDING_BOXES_ROUTE,
      Permission.OS_HISTORICAL_BOXES_ROUTE,
      Permission.SUPERVISIONS_ROUTE,
    ],
  },
  { id: 31, name: 'Administrador Local (oferente)', permissions: [] },
]

const seed = async () => {
  await dbClient.insert(roleTable).values(BASE_ROLES).onConflictDoNothing()
}

export default seed
