'use server'

import { updateCenterBeneficiariesUseCase, UpdateCenterBeneficiariesUseCaseParams } from 'domain-clean/center/use-cases/update-center-beneficiaries.use-case'

export const updateCenterBeneficiariesAction = async (data: UpdateCenterBeneficiariesUseCaseParams) => {
  try {
    const result = await updateCenterBeneficiariesUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al actualizar los beneficiarios del centro',
      }
    }

    return {
      success: true,
      message: 'Beneficiarios del centro actualizados exitosamente',
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al actualizar los beneficiarios del centro'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
