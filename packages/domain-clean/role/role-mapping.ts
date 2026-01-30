export const rolesMapper: Record<number, string> = {
  1: 'Administrador General',
  2: 'Gestor OS',
  3: 'Gestor de Oferentes',
  4: 'Gestor de Productos',
  5: 'Encargado de Recepción',
  6: 'Supervisor de Recepción',
  7: 'Gestor de Bodega',
  8: 'Encargado de FRUVER',
  9: 'Responsable de Asignación',
  10: 'Gestor de Certificados',
  11: 'Coordinador de Retiro en Tienda (RDT)',
  12: 'Analista de Control de Gestión',
  13: 'Encargado de Ajustes en Productos',
  14: 'Trabajadora Social',
  15: 'Gestor Despensas Sociales',
  16: 'Gestor Picking',
  17: 'Visualizador',
  18: 'Gestor de Oferentes (Solo Lectura)',
  19: 'Gestor de Productos (Solo Lectura)',
  20: 'Encargado de Bodega (Solo Lectura)',
  21: 'Responsable de Asignación (Solo Lectura)',
  22: 'Gestor de Certificados (Solo Lectura)',
  23: 'Coordinador de Retiro en Tienda (RDT) (Solo Lectura)',
  24: 'Analista de Control de Gestión (Solo Lectura)',
  25: 'Trabajadora Social (Solo Lectura)',
  26: 'Gestor Despensas Sociales (Solo Lectura)',
  27: 'Gestor Picking (Solo Lectura)',
  28: 'Administrador Despensa Social',
  29: 'Administrador Centro',
  30: 'Administrador OS',
  31: 'Administrador Local (oferente)',
}

export const getRoleName = (roleId: number): string => {
  return rolesMapper[roleId] || `Rol ${roleId}`
}

export const getRoleNames = (roleIds: number[]): string => {
  return roleIds.map(getRoleName).join(', ')
}

export const centerRoles = [
  { id: 29, name: rolesMapper[29] },
  { id: 30, name: rolesMapper[30] },
]

export const updateTRNotificationRoles = [{ id: 1, name: rolesMapper[1] }]

export const offerorRoles = [
  { id: 3, name: rolesMapper[3] },
  { id: 18, name: rolesMapper[18] },
]

export const offerorStoreRoles = [{ id: 31, name: rolesMapper[31] }]

export const socialAssistantRoles = [14, 25]

export const socialOrganizationRoles = [{ id: 30, name: rolesMapper[30] }]

export const centerAdminRole = 29

export const socialOrganizationAdminRole = 30

export const warehouseItemExpiringInNDaysNotificationRoles = [
  { id: 9, name: rolesMapper[9] },
  { id: 13, name: rolesMapper[13] },
]
