import { OfferorRepository } from 'database/repositories'
import { OfferorUpdateInput } from 'database/schema'
import { unitOfWork } from 'database/unit-of-work'
import { onlyHyphenRut } from 'string'

import { createOfferorHistoryRecordsUseCase } from '../../offeror-history/use-cases/create-history-records.use-case'
import { detectOfferorChanges } from '../../offeror-history/utils/detect-changes'

export interface UpdateOfferorUseCaseParams extends OfferorUpdateInput {
  updatedBy: string // User ID who is making the update
}

export const updateOfferorUseCase = async (params: UpdateOfferorUseCaseParams) => {
  const { rut, legalRepresentativeRut, updatedBy, ...restParams } = params

  // Validate RUT format
  const hyphenRut = onlyHyphenRut(rut ?? '')
  if (!hyphenRut) throw new Error('Invalid RUT')

  let hyphenLegalRepresentativeRut: string | null = null
  if (legalRepresentativeRut) {
    hyphenLegalRepresentativeRut = onlyHyphenRut(legalRepresentativeRut ?? '')
    if (!hyphenLegalRepresentativeRut) {
      throw new Error('Invalid Legal Representative RUT')
    }
  }

  const normalizedParams: OfferorUpdateInput = {
    ...restParams,
    rut: hyphenRut,
    legalRepresentativeRut: hyphenLegalRepresentativeRut,
  }

  const offerorRepository = new OfferorRepository()

  const currentOfferor = await offerorRepository.getById(normalizedParams.id)
  if (!currentOfferor) {
    throw new Error('Offeror not found')
  }

  const changes = detectOfferorChanges(currentOfferor, normalizedParams)

  return await unitOfWork.startTransaction(async (tx) => {
    offerorRepository.setContext(tx)

    const updatedOfferor = await offerorRepository.update(normalizedParams)

    if (changes.length > 0) {
      await createOfferorHistoryRecordsUseCase({
        offerorId: updatedOfferor.id,
        createdBy: updatedBy,
        changes
      }, tx)
    }

    return updatedOfferor
  })
}
