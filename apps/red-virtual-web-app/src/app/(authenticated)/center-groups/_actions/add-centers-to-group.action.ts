'use server'

import { addCentersToGroupUseCase, AddCentersToGroupUseCaseParams } from 'domain-clean/center-group/use-cases/add-centers.use-case'
import { revalidatePath } from 'next/cache'
import { getPostgresErrorMessage } from 'utils'

export const addCentersToGroupAction = async (data: AddCentersToGroupUseCaseParams) => {
  try {
    await addCentersToGroupUseCase(data)

    revalidatePath('/picking')

    return {
      success: true,
      message: 'Centros agregados al grupo exitosamente',
    }
  } catch (error) {
    const { message } = getPostgresErrorMessage(error, {
      defaultMessage: 'Ha ocurrido un error al agregar los centros al grupo',
    })

    return {
      success: false,
      message,
    }
  }
}
