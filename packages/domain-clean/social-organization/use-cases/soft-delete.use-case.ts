import { 
  SocialOrganizationRepository, 
  CenterRepository, 
  SocialOrganizationContactRepository, 
  CenterContactRepository,
  unitOfWork 
} from 'database'

type SoftDeleteSocialOrganizationParams = {
  id: string
  deletedBy: string
  deletedReason?: string
}

type SoftDeleteSocialOrganizationResult = {
  socialOrganizationDeleted: boolean
  centersDeleted: number
  centerContactsDeleted: number
  socialOrganizationContactsDeleted: number
}

export const softDeleteSocialOrganizationUseCase = async ({
  id,
  deletedBy,
  deletedReason,
}: SoftDeleteSocialOrganizationParams): Promise<SoftDeleteSocialOrganizationResult> => {
  const socialOrganizationRepository = new SocialOrganizationRepository()
  const centerRepository = new CenterRepository()
  const socialOrganizationContactRepository = new SocialOrganizationContactRepository()
  const centerContactRepository = new CenterContactRepository()

  const socialOrganization = await socialOrganizationRepository.getById(id)
  
  if (!socialOrganization) {
    throw new Error(`Social organization with id ${id} not found`)
  }

  if (socialOrganization.deletedAt) {
    throw new Error(`Social organization ${id} is already deleted`)
  }

  let summary: SoftDeleteSocialOrganizationResult = {
    socialOrganizationDeleted: false,
    centersDeleted: 0,
    centerContactsDeleted: 0,
    socialOrganizationContactsDeleted: 0,
  }

  await unitOfWork.startTransaction(async (tx) => {
    socialOrganizationRepository.setContext(tx)
    centerRepository.setContext(tx)
    socialOrganizationContactRepository.setContext(tx)
    centerContactRepository.setContext(tx)

    const deleteData = {
      deletedBy,
      deletedReason: deletedReason ?? null,
    }

    const [osDeleted, centerIds, socialOrganizationContactIds] = await Promise.all([
      socialOrganizationRepository.softDelete(id, deleteData),
      centerRepository.getIdsBySocialOrganizationId(id),
      socialOrganizationContactRepository.getIdsBySocialOrganizationId(id)
    ])

    const [contactIds, deletedSocialOrganizationContacts] = await Promise.all([
      centerContactRepository.getIdsByCenterIds(centerIds),
      socialOrganizationContactRepository.softDeleteMany(socialOrganizationContactIds)
    ])
    
    const [deletedCenterContacts, deletedCenters] = await Promise.all([
      centerContactRepository.softDeleteMany(contactIds, deleteData),
      centerRepository.softDeleteMany(centerIds, deleteData)
    ])

    summary = {
      socialOrganizationDeleted: osDeleted,
      centersDeleted: deletedCenters,
      centerContactsDeleted: deletedCenterContacts,
      socialOrganizationContactsDeleted: deletedSocialOrganizationContacts,
    }
  })

  return summary
}
