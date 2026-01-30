'use client'

import { Permission } from 'domain-clean/enums'
import React, { createContext, useContext, useMemo } from 'react'

export const SUPER_PERMISSION: Permission = Permission.SYSTEM_ALL // Todos los permisos

type PermissionContextValue = {
  permissions: Permission[]
}

const PermissionContext = createContext<PermissionContextValue>({ permissions: [] })

/** Wrapper para el proveedor de permisos */
export function PermissionProvider({
  permissions,
  children,
}: {
  permissions: Permission[]
  children: React.ReactNode
}) {
  // mantiene una referencia estable para re-renderizados
  const value = useMemo<PermissionContextValue>(() => ({ permissions }), [permissions])

  return <PermissionContext.Provider value={value}>{children}</PermissionContext.Provider>
}

/** Obtiene lista completa de permisos */
export function usePermissions(): Permission[] {
  return useContext(PermissionContext).permissions
}

/** Verifica un permiso único (el super-permiso hace bypass) */
export function usePermission(required: Permission): boolean {
  const { permissions } = useContext(PermissionContext)

  return permissions.includes(SUPER_PERMISSION) || permissions.includes(required)
}

/** Debe tener todos los permisos */
export function usePermissionAll(required: Permission[]): boolean {
  const { permissions } = useContext(PermissionContext)
  if (permissions.includes(SUPER_PERMISSION)) return true

  return required.every((p) => permissions.includes(p))
}

/** Debe tener al menos un permiso */
export function usePermissionAny(required: Permission[]): boolean {
  const { permissions } = useContext(PermissionContext)
  if (permissions.includes(SUPER_PERMISSION)) return true

  return required.some((p) => permissions.includes(p))
}

/** Componente de conveniencia para ocultar/mostrar UI según permiso */
export function RequirePermission({
  required,
  any = false,
  children,
  fallback = null,
}: {
  required?: Permission | Permission[]
  any?: boolean
  children: React.ReactNode
  fallback?: React.ReactNode
}) {
  const permissions = usePermissions()
  if (!required) return <>{children}</>
  const hasSuper = permissions.includes(SUPER_PERMISSION)

  let ok: boolean
  if (Array.isArray(required)) {
    ok =
      hasSuper ||
      (any
        ? required.some((p) => permissions.includes(p))
        : required.every((p) => permissions.includes(p)))
  } else {
    ok = hasSuper || permissions.includes(required)
  }

  return ok ? <>{children}</> : <>{fallback}</>
}
