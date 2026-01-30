import { AgeSegment } from 'domain-clean/enums'
import { ageSegmentTranslation } from 'translations'

/**
 * Converts full age segment translation to short format for form labels
 * Example: "De 0 a 2 años" -> "0-2 años"
 */
export const getShortAgeSegmentLabel = (segment: AgeSegment): string => {
  const fullLabel = ageSegmentTranslation[segment]
  
  // Handle special case for "60+ años"
  if (segment === AgeSegment.FROM_60_YEARS_AND_ABOVE) {
    return '60+ años'
  }
  
  // Remove "De " prefix and replace " a " with "-"
  return fullLabel
    .replace('De ', '')
    .replace(' a ', '-')
}
