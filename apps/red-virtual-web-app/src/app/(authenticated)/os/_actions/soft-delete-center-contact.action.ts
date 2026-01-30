'use server';

import { softDeleteCenterContactUseCase } from 'domain-clean/center-contact/use-cases/soft-delete.use-case';

export const softDeleteCenterContactAction = async (id: string) => {
  return await softDeleteCenterContactUseCase({ id });
};
