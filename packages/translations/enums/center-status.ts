import { CenterStatus } from 'domain-clean/enums'

export const centerStatusTranslation: Record<CenterStatus, string> = {
  [CenterStatus.ACTIVE]: 'Activo',
  [CenterStatus.INACTIVE]: 'Inactivo',
  [CenterStatus.SUSPENDED]: 'Suspendido',
}