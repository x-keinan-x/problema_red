import { UserRepository, CenterContactRepository } from 'database/repositories'
import { listRolesUseCase } from 'domain-clean/role/use-cases'

export const getUserDetailUseCase = async (userId: string) => {
  const userRepository = new UserRepository()
  const centerContactRepository = new CenterContactRepository()

  const user = await userRepository.getById(userId)

  if (!user) {
    throw new Error('Usuario no encontrado')
  }

  const centerContact = await centerContactRepository.getByEmail(user.email)
  const roles = await listRolesUseCase({ ids: user.roles })

  return {
    personalInfo: {
      id: user.id,
      rut: user.rut,
      firstName: user.firstName,
      fatherLastName: user.fatherLastName,
      motherLastName: user.motherLastName,
      email: user.email,
      phone: user.phone,
      status: user.status
    },
    contactInfo: {
      type: centerContact?.role || '',
      scope: centerContact?.center?.name || '',
      email: centerContact?.email || '',
      phone: centerContact?.phone || ''
    },
    userRoles: roles.map((r) => ({ id: r.id, name: r.name }))
  }
}
