import {
  ApplicantRelationWithOS,
  BeneficiariesRange,
  SocialOrganizationRequestStatus,
  SocialOrganizationType,
} from 'domain-clean/enums'
import { relations } from 'drizzle-orm'
import {
  pgTable,
  uuid,
  varchar,
  text,
  smallint,
  boolean,
  timestamp,
  serial,
} from 'drizzle-orm/pg-core'

import {
  socialOrganizationRequestStatusEnum,
  applicantRelationWithOSEnum,
  beneficiariesRangeEnum,
  communesEnum,
  socialOrganizationTypeEnum,
  socialOrganizationActivityTypeEnum,
  regionEnum,
  socialOrganizationRequestRejectionReasonEnum,
} from './enums'
import { userTable } from './user'

export const socialOrganizationRequestTable = pgTable('social_organization_requests', {
  id: uuid('id').primaryKey().defaultRandom(),
  hasLegalPersonality: boolean('has_legal_personality').default(false),
  requestNumber: serial('request_number').unique().notNull(),
  status: socialOrganizationRequestStatusEnum('status')
    .notNull()
    .default(SocialOrganizationRequestStatus.SENT),
  socialOrganizationRut: varchar('social_organization_rut').notNull(),
  socialOrganizationName: varchar('social_organization_name').notNull(),
  socialOrganizationLegalName: varchar('social_organization_legal_name').notNull(),
  socialOrganizationType: socialOrganizationTypeEnum('social_organization_type')
    .notNull()
    .default(SocialOrganizationType.NORMAL),
  socialOrganizationCommune: communesEnum('social_organization_commune').notNull(),
  socialOrganizationActivityType: socialOrganizationActivityTypeEnum(
    'social_organization_activity_type',
  ),
  socialOrganizationRegion: regionEnum('social_organization_region').notNull(),
  beneficiariesRange: beneficiariesRangeEnum('beneficiaries_range')
    .notNull()
    .default(BeneficiariesRange.R1_24),
  operatingCommunes: communesEnum('operating_communes').array().notNull(),
  validatedAt: timestamp('validated_at', { withTimezone: true, mode: 'string' }),
  validatedBy: varchar('validated_by'),
  applicantRut: varchar('applicant_rut').notNull(),
  applicantName: varchar('applicant_name').notNull(),
  applicantFirstLastName: varchar('applicant_first_last_name').notNull(),
  applicantSecondLastName: varchar('applicant_second_last_name'),
  applicantEmail: varchar('applicant_email').notNull(),
  applicantPhone: varchar('applicant_phone'),
  applicantRelationWithOS: applicantRelationWithOSEnum('applicant_relation_with_os')
    .notNull()
    .default(ApplicantRelationWithOS.EXTERNAL),
  legalRepresentativeRut: varchar('legal_representative_rut').notNull(),
  legalRepresentativeFirstName: varchar('legal_representative_first_name').notNull(),
  legalRepresentativeFatherLastName: varchar('legal_representative_father_last_name').notNull(),
  legalRepresentativeMotherLastName: varchar('legal_representative_mother_last_name'),
  legalRepresentativeEmail: varchar('legal_representative_email').notNull(),
  legalRepresentativePhone: varchar('legal_representative_phone'),
  legalRepresentativeMobile: varchar('legal_representative_mobile'),
  expirationDays: smallint('expiration_days').default(30),
  approvedByCoordinatorOS: boolean('approved_by_coordinator_os').default(false),
  rejectionReason: socialOrganizationRequestRejectionReasonEnum('rejection_reason'),
  observations: text('observations'),
  reactivationReason: text('reactivation_reason'),
  assignedTo: uuid('assigned_to').references(() => userTable.id),
  createdAt: timestamp('created_at', {
    withTimezone: true,
    mode: 'string',
  })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp('updated_at', {
    withTimezone: true,
    mode: 'string',
  })
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date().toISOString()),
  lastActivity: timestamp('last_activity', {
    withTimezone: true,
    mode: 'string',
  })
    .defaultNow()
    .notNull(),
  inactivityDays: smallint('inactivity_days').default(30),
})

export const socialOrganizationRequestRelations = relations(
  socialOrganizationRequestTable,
  ({ one }) => ({
    assignedUser: one(userTable, {
      fields: [socialOrganizationRequestTable.assignedTo],
      references: [userTable.id],
    }),
  }),
)

export type SocialOrganizationRequest = typeof socialOrganizationRequestTable.$inferSelect

export type SocialOrganizationRequestInput = typeof socialOrganizationRequestTable.$inferInsert

export type SocialOrganizationRequestUpdateInput = Partial<Omit<SocialOrganizationRequestInput, 'id' | 'createdAt'>>

export type SocialOrganizationRequestField = keyof Omit<SocialOrganizationRequest, 'id' | 'createdAt' | 'updatedAt' | 'lastActivity'>