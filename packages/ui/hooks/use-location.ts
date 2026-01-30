import { Commune, Region } from 'domain-clean/enums'
import { getRegionOptions, getCommuneOptionsByRegion } from 'domain-clean/utils'
import { communeTranslation } from 'translations/enums'

export interface LocationHookReturn {
  regionOptions: { value: Region; label: string }[]
  communesOptions: { value: Commune; label: string }[]

  getAvailableCommunes: (
    selectedCommunes: Commune[],
    selectedRegion?: Region,
  ) => { value: Commune; label: string }[]
  getSelectedCommunes: (fieldValue: Commune[] | undefined) => Commune[]

  addCommune: (
    communeValue: Commune,
    selectedCommunes: Commune[],
    onChange: (communes: Commune[]) => void,
  ) => void

  removeCommune: (
    communeToRemove: Commune,
    selectedCommunes: Commune[],
    onChange: (communes: Commune[]) => void,
  ) => void

  handleCommuneAdd: (
    value: string,
    selectedCommunes: Commune[],
    onChange: (communes: Commune[]) => void,
  ) => void

  handleCommuneRemove: (
    commune: Commune,
    selectedCommunes: Commune[],
    onChange: (communes: Commune[]) => void,
  ) => void

  getAvailableCommunesForRegion: (
    selectedRegion?: Region,
  ) => Array<{ value: Commune; label: string }>

  handleSingleCommuneChange: (
    value: string,
    onChange: (commune: string | undefined) => void,
  ) => void
}

export const useLocation = (): LocationHookReturn => {
  const regionOptions = getRegionOptions()

  const communesOptions = Object.values(Commune).map((commune) => ({
    value: commune,
    label: communeTranslation[commune],
  }))

  const getAvailableCommunes = (selectedCommunes: Commune[], selectedRegion?: Region) => {
    let availableOptions = communesOptions

    if (selectedRegion) {
      const regionCommunes = getCommuneOptionsByRegion(selectedRegion)
      availableOptions = regionCommunes
        .map((commune) => ({
          value: commune.value,
          label: communeTranslation[commune.value],
        }))
        .sort((a, b) => a.label.localeCompare(b.label))
    }

    // Filter out already selected communes and sort alphabetically
    return availableOptions
      .filter((option) => !selectedCommunes.includes(option.value))
      .sort((a, b) => a.label.localeCompare(b.label, 'es'))
  }

  const getSelectedCommunes = (fieldValue: Commune[] | undefined) => {
    return fieldValue || []
  }

  const addCommune = (
    communeValue: Commune,
    selectedCommunes: Commune[],
    onChange: (communes: Commune[]) => void,
  ) => {
    if (!selectedCommunes.includes(communeValue)) {
      onChange([...selectedCommunes, communeValue])
    }
  }

  const removeCommune = (
    communeToRemove: Commune,
    selectedCommunes: Commune[],
    onChange: (communes: Commune[]) => void,
  ) => {
    onChange(selectedCommunes.filter((commune: Commune) => commune !== communeToRemove))
  }

  const handleCommuneAdd = (
    value: string,
    selectedCommunes: Commune[],
    onChange: (communes: Commune[]) => void,
  ) => {
    addCommune(value as Commune, selectedCommunes, onChange)
  }

  const handleCommuneRemove = (
    commune: Commune,
    selectedCommunes: Commune[],
    onChange: (communes: Commune[]) => void,
  ) => {
    removeCommune(commune, selectedCommunes, onChange)
  }

  const getAvailableCommunesForRegion = (selectedRegion?: Region) => {
    if (selectedRegion) {
      const regionCommunes = getCommuneOptionsByRegion(selectedRegion)

      return regionCommunes
        .map((commune) => ({
          value: commune.value,
          label: communeTranslation[commune.value],
        }))
        .sort((a, b) => a.label.localeCompare(b.label, 'es'))
    }

    return communesOptions.sort((a, b) => a.label.localeCompare(b.label, 'es'))
  }

  const handleSingleCommuneChange = (
    value: string,
    onChange: (commune: string | undefined) => void,
  ) => {
    if (value) {
      onChange(value)
    } else {
      onChange(undefined)
    }
  }

  return {
    regionOptions,
    communesOptions,
    getAvailableCommunes,
    getSelectedCommunes,
    addCommune,
    removeCommune,
    handleCommuneAdd,
    handleCommuneRemove,
    handleSingleCommuneChange,
    getAvailableCommunesForRegion,
  }
}
