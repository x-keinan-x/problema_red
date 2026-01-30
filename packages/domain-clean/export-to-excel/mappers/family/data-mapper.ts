import { Family } from 'database/schema'
import { assignmentModelTranslation } from 'translations/enums/assignment-model'
import { genderTranslation } from 'translations/enums/gender'

export const familyDataMapper = (family: Family) => {
  return {
    ...family,
    assignmentModel: family.assignmentModel ? assignmentModelTranslation[family.assignmentModel] : null,
    gender: family.gender ? genderTranslation[family.gender] : null,
    isFood: family.isFood ? 'Sí' : 'No',
    requiresSize: family.requiresSize ? 'Sí' : 'No',
    payrollQuestion: family.payrollQuestion ? 'Sí' : 'No',
    isActive: family.isActive ? 'Sí' : 'No',
  }
}
