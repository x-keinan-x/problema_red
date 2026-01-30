import { UserStatus } from 'domain-clean/enums'

export const userStatusTranslation: Record<UserStatus, string> = {
  [UserStatus.ACTIVE]: 'Activo',
  [UserStatus.INACTIVE]: 'Inactivo',
  [UserStatus.PENDING_PASSWORD]: 'Contraseña pendiente',
}
