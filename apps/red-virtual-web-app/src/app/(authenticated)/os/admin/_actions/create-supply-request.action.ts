'use server';

import { createCenterSupplyRequestUseCase, CreateCenterSupplyRequestParams } from 'domain-clean/center-supply-request/use-cases/create.use-case';
import { revalidatePath } from 'next/cache';
import { convertToPlainObject } from 'utils';

export const createCenterSupplyRequestAction = async (data: CreateCenterSupplyRequestParams) => {
  try {
    const result = await createCenterSupplyRequestUseCase(data);

    if (!result || !result.offer) {
      return {
        success: false,
        message: 'Error al crear la solicitud ¿Qué hay para mí?',
        data: null
      };
    }

    revalidatePath('/home')
    revalidatePath('/os/channel-boxes')

    return {
      success: true,
      message: 'Solicitud ¿Qué hay para mí? creada exitosamente',
      data: {
        offer: convertToPlainObject(result.offer),
        centerSupplyRequestId: result.centerSupplyRequestId,
      },
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error interno del servidor',
      data: null
    };
  }
};
