import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { UserStatus } from 'domain-clean/enums'

export interface UserDetailData {
  personalInfo: {
    id: string
    rut: string
    firstName: string
    fatherLastName: string
    motherLastName: string
    fullName: string
    email: string
    phone: string
    status: UserStatus
  }
  contactInfo: {
    type: string
    scope: string
    email: string
    phone: string
  }
  userRoles: {
    id: number
    name: string
  }[]
}

const getUserDetailFetcher = async (userId: string) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<UserDetailData>(`/users/${userId}`)
  
  return data
}

export const useUserDetailFetcher = (id?: string) => {
  const query = useQuery({
    queryKey: ['get-user-detail', id],
    queryFn: () => getUserDetailFetcher(id as string),
    enabled: !!id,
  })

  return query
}
