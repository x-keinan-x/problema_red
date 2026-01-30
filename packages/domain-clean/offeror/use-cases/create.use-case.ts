import { OfferorRepository } from 'database/repositories'
import { OfferorInput } from 'database/schema'
import { onlyHyphenRut } from 'string'

export const createOfferorUseCase = async (params: OfferorInput) => {
  const { rut, legalRepresentativeRut, distributionChannels } = params

  const hyphenRut = onlyHyphenRut(rut ?? '')

  if (!hyphenRut) throw new Error('Invalid RUT')
  let hyphenLegalRepresentativeRut: string | null = null
  if (legalRepresentativeRut) {
    hyphenLegalRepresentativeRut = onlyHyphenRut(legalRepresentativeRut ?? '')
    if (!hyphenLegalRepresentativeRut) throw new Error('Invalid Legal Representative RUT')
  }

  // Ensure distributionChannels is an array
  const normalizedDistributionChannels = Array.isArray(distributionChannels) 
    ? distributionChannels 
    : []

  const normalizedParams: OfferorInput = {
    ...params,
    rut: hyphenRut,
    legalRepresentativeRut: hyphenLegalRepresentativeRut,
    distributionChannels: normalizedDistributionChannels,
  }

  const offerorRepository = new OfferorRepository()
  const offeror = await offerorRepository.create(normalizedParams)

  return offeror
}
