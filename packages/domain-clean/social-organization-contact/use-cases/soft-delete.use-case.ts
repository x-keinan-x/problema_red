import { SocialOrganizationContactRepository } from 'database'

type SoftDeleteSocialOrganizationContactParams = {
  id: string
  deletedBy: string
  deletedReason?: string | null
}

export const softDeleteSocialOrganizationContactUseCase = async ({
  id,
  deletedBy,
  deletedReason,
}: SoftDeleteSocialOrganizationContactParams): Promise<boolean> => {
  const socialOrganizationContactRepository = new SocialOrganizationContactRepository()

  const socialOrganizationContact = await socialOrganizationContactRepository.getById(id)
  
  if (!socialOrganizationContact) {
    throw new Error(`Social organization contact with id ${id} not found`)
  }

  const deleted = await socialOrganizationContactRepository.softDelete(id, { 
    deletedBy, 
    deletedReason 
  })

  return deleted
}
