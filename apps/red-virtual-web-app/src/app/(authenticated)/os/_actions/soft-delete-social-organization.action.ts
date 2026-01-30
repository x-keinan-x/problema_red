'use server';

import { softDeleteSocialOrganizationUseCase } from 'domain-clean/social-organization/use-cases/soft-delete.use-case';
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases';

export const softDeleteSocialOrganizationAction = async (
  id: string, 
  deletedReason?: string
) => {
  const user = await getCurrentUserUseCase();
  
  if (!user) {
    throw new Error('User not found');
  }
  
  return await softDeleteSocialOrganizationUseCase({ 
    id, 
    deletedBy: user.id, 
    deletedReason 
  }); 
};