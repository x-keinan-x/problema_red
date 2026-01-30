import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { Offeror } from 'domain-clean/offeror/offeror.entity'

const getOfferorByRutFetcher = async (rut: string) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<Offeror>(`offerors/rut/${rut}`)

  return data
}

export const useGetOfferorByRutFetcher = (rut?: string) => {
  const query = useQuery({
    queryKey: ['get-offeror-by-rut', rut],
    queryFn: () => getOfferorByRutFetcher(rut!),
    enabled: !!rut,
  })

  return query
}
