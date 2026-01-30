import { AgeSegment } from 'domain-clean/enums'

export const ageSegmentTranslation: Record<AgeSegment, string> = {
  [AgeSegment.FROM_0_TO_2_YEARS]: 'De 0 a 2 años',
  [AgeSegment.FROM_3_TO_5_YEARS]: 'De 3 a 5 años',
  [AgeSegment.FROM_6_TO_13_YEARS]: 'De 6 a 13 años',
  [AgeSegment.FROM_14_TO_17_YEARS]: 'De 14 a 17 años',
  [AgeSegment.FROM_18_TO_29_YEARS]: 'De 18 a 29 años',
  [AgeSegment.FROM_30_TO_59_YEARS]: 'De 30 a 59 años',
  [AgeSegment.FROM_60_YEARS_AND_ABOVE]: 'De 60 años en adelante',
}