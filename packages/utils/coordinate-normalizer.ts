/**
 * Normalizes coordinates to a fixed number of decimal places
 * to prevent false change detection due to precision differences
 */
export const normalizeCoordinate = (value: string | null, decimals: number = 6): string | null => {
  if (!value) return null
  const num = parseFloat(value)
  if (isNaN(num)) return value
  
  return num.toFixed(decimals)
}

/**
 * Normalizes coordinates to 6 decimal places (Google Maps precision)
 */
export const normalizeCoordinates = (coordLat?: string | null, coordLng?: string | null) => ({
  coordLat: coordLat ? normalizeCoordinate(coordLat, 6) : coordLat,
  coordLng: coordLng ? normalizeCoordinate(coordLng, 6) : coordLng,
})
