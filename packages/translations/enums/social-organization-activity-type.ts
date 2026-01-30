import { SocialOrganizationActivityType } from 'domain-clean/enums'

export const socialOrganizationActivityTypeTranslation: Record<
  SocialOrganizationActivityType,
  string
> = {
  [SocialOrganizationActivityType.ADMINISTRATIVA]: 'Administrativa',
  [SocialOrganizationActivityType.ALBERGUE_PERSONAS_SITUACION_CALLE]:
    'Albergue o atención de personas en situación calle',
  [SocialOrganizationActivityType.ALBERGUE_MIGRANTES]: 'Albergue para migrantes',
  [SocialOrganizationActivityType.APOYO_PERSONAS_PRIVADAS_LIBERTAD]:
    'Apoyo a personas privadas de libertad',
  [SocialOrganizationActivityType.CAMPAMENTO]: 'Campamento',
  [SocialOrganizationActivityType.CANASTAS_APOYO_FAMILIAS_VULNERABLES]:
    'Canastas de apoyo a familias vulnerables',
  [SocialOrganizationActivityType.CASA_ACOGIDA]: 'Casa de acogida',
  [SocialOrganizationActivityType.CENTRO_FORMACION_LABORAL]: 'Centro de formación laboral',
  [SocialOrganizationActivityType.CENTRO_INTERVENCION_AMBULATORIA]:
    'Centro de intervención ambulatoria',
  [SocialOrganizationActivityType.CENTRO_REHABILITACION]: 'Centro de rehabilitación',
  [SocialOrganizationActivityType.CLAUSTRO_HOGAR_RELIGIOSOS]: 'Claustro/ Hogar de religiosos/as',
  [SocialOrganizationActivityType.COLEGIO_JARDIN_SALA_CUNA]: 'Colegio, Jardín infantil o Sala cuna',
  [SocialOrganizationActivityType.COMEDOR_SOCIAL]: 'Comedor social',
  [SocialOrganizationActivityType.CORPORACION_MUNICIPAL]: 'Corporación Municipal',
  [SocialOrganizationActivityType.HOSPITAL_CENTRO_SALUD]: 'Hospital o centro de salud',
  [SocialOrganizationActivityType.IGLESIA_CATOLICA_EVANGELICA]: 'Iglesia católica/ evangélica',
  [SocialOrganizationActivityType.JUNTA_VECINOS]: 'Junta de Vecinos',
  [SocialOrganizationActivityType.OLLA_COMUN]: 'Olla común',
  [SocialOrganizationActivityType.RESIDENCIA_MUJERES]: 'Residencia de mujeres',
  [SocialOrganizationActivityType.RESIDENCIA_ADULTOS_MAYORES]:
    'Residencia o guardería de adultos mayores',
  [SocialOrganizationActivityType.RESIDENCIA_NNAJ]: 'Residencia o guardería de NNAJ',
  [SocialOrganizationActivityType.RESIDENCIA_PERSONAS_DISCAPACIDAD]:
    'Residencia o guardería de personas con discapacidad',
  [SocialOrganizationActivityType.RUTA_CALLE]: 'Ruta calle',
  [SocialOrganizationActivityType.TALLERES]: 'Talleres',
}
