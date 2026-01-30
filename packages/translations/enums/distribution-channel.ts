import { DistributionChannel } from 'domain-clean/enums'

export const distributionChannelTranslation: Record<DistributionChannel, string> = {
  [DistributionChannel.SAN_BERNARDO_WAREHOUSE]: 'Bodega San Bernardo',
  [DistributionChannel.EMERGENCY]: 'Emergencia',
  [DistributionChannel.SOCIAL_PANTRY]: 'Despensa social',
  [DistributionChannel.RDT]: 'Retiro directo en Tienda',
}
