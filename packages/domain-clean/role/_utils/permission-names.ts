import { Permission } from 'domain-clean/enums'

export const permissionNames: Record<Permission, string> = {
  [Permission.SYSTEM_ALL]: 'Super permiso',
  // Home
  [Permission.HOME_ROUTE]: 'Acceso a la vista de inicio',
  // OS
  [Permission.OS_ROUTE]: 'Acceso a la vista de organizaciones sociales',
  [Permission.OS_CREATE]: 'Crear organización social',
  [Permission.OS_UPDATE]: 'Editar organización social',
  [Permission.OS_DELETE]: 'Eliminar organización social',
  [Permission.OS_SETTINGS_ROUTE]: 'Acceso a la vista de mis datos',
  [Permission.OS_RDT_BOXES_ROUTE]: 'Acceso a la vista de cajas disponibles RDT',
  [Permission.OS_CHANNEL_BOXES_ROUTE]: 'Acceso a la vista de cajas disponibles canal',
  [Permission.OS_PENDING_BOXES_ROUTE]: 'Acceso a la vista de cajas pendiente de retiro',
  [Permission.OS_HISTORICAL_BOXES_ROUTE]: 'Acceso a la vista de cajas históricas',
  // Supervisions
  [Permission.SUPERVISIONS_ROUTE]: 'Acceso a la vista de supervisiones',
  // Offeror
  [Permission.OFFEROR_ROUTE]: 'Acceso a la vista de oferentes',
  // Product
  [Permission.PRODUCT_ROUTE]: 'Acceso a la vista de productos',
  // Warehouse
  [Permission.WAREHOUSE_ROUTE]: 'Acceso a la vista de bodega',
  // Document
  [Permission.DOCUMENT_ROUTE]: 'Acceso a la vista de documentos',
  // Reception
  [Permission.RECEPTION_ROUTE]: 'Acceso a la vista de recepción',
  // USERS
  [Permission.USER_ROUTE]: 'Acceso a la vista de usuarios',
  [Permission.USER_CREATE]: 'Crear usuario',
  [Permission.USER_UPDATE]: 'Editar usuario',
  [Permission.USER_DELETE]: 'Eliminar usuario',
}
