import { BeneficiariesRange } from 'domain-clean/enums'

export const beneficiariesRangeTranslation: Record<BeneficiariesRange, string> = {
  [BeneficiariesRange.R1_24]: '1 a 24',
  [BeneficiariesRange.R25_60]: '25 a 60',
  [BeneficiariesRange.R61_100]: '61 a 100',
  [BeneficiariesRange.R101_150]: '101 a 150',
  [BeneficiariesRange.R151_250]: '151 a 250',
  [BeneficiariesRange.R251_400]: '251 a 400',
  [BeneficiariesRange.R401_1000]: '401 a 1000',
  [BeneficiariesRange.R1001_2000]: '1001 a 2000',
  [BeneficiariesRange.R2001_5000]: '2001 a 5000',
  [BeneficiariesRange.R5001_PLUS]: '5001 o más',
}
