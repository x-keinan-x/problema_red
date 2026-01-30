'use server';

import { softDeleteCenterUseCase } from 'domain-clean/center/use-cases/soft-delete.use-case';
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases';

export const softDeleteCenterAction = async (
  id: string, 
  deletedReason?: string
) => {
  const user = await getCurrentUserUseCase();

  if (!user) {
    throw new Error('User not found');
  }

  return await softDeleteCenterUseCase({ 
    id, 
    deletedBy: user.id, 
    deletedReason });
};