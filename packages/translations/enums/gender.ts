import { Gender } from 'domain-clean/enums'

export const genderTranslation: Record<Gender, string> = {
  [Gender.FEMALE]: 'Femenino',
  [Gender.MALE]: 'Masculino',
  [Gender.BOTH]: 'Ambos',
}