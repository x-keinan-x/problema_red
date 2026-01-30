import { IncomingSkuStatus } from 'domain-clean/enums'

export const incomingSkuStatusTranslation: Record<IncomingSkuStatus, string> = {
  [IncomingSkuStatus.DETERMINED]: 'Determinado',
  [IncomingSkuStatus.UNDETERMINED]: 'Indeterminado',
}
