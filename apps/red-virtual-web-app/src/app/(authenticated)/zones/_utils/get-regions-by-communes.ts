import { Commune, Region, regionCommuneMapper } from 'domain-clean/enums'

export const getRegionsByCommunes = (communes: Commune[]): Region[] => {
  const regionsSet = new Set<Region>()
  const communesSet = new Set(communes)

  for (const [region, regionCommunes] of Object.entries(regionCommuneMapper) as [
    Region,
    Commune[],
  ][]) {
    const hasIntersection = regionCommunes.some((c) => communesSet.has(c))
    if (hasIntersection) {
      regionsSet.add(region)
    }
  }

  return Array.from(regionsSet)
}
