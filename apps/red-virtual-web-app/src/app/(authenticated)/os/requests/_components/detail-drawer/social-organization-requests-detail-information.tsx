'use client'

import { Loader2, Edit2 } from 'lucide-react'
import { useState } from 'react'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Card,
  CardContent,
  H2,
  H3,
  Separator,
  DataSection,
  Button,
} from 'ui'

import { GetSocialOrganizationRequestDetailResponse } from '../../_fetchers/use-get-social-organization-request-detail.fetcher'
import { splitIntoPairs } from '../../_utils/layout.utils'
import { EditSocialOrganizationRequestForm } from './edit-social-organization-request-form'

type SocialOrganizationRequestsDetailInformationProps = {
  requestNumber: string
  requestStatus: string
  sections: DataSection[]
  loading?: boolean
  socialOrganizationRequestData?: GetSocialOrganizationRequestDetailResponse
  onEditSuccess?: () => void
}

export function SocialOrganizationRequestsDetailInformation({
  requestNumber,
  requestStatus,
  sections,
  loading,
  socialOrganizationRequestData,
  onEditSuccess,
}: SocialOrganizationRequestsDetailInformationProps) {
  const [isEditing, setIsEditing] = useState(false)

  const handleEditSubmit = () => {
    setIsEditing(false)
    onEditSuccess?.()
  }

  return (
    <div className="flex h-screen flex-col gap-8">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <H2 className="text-lg font-semibold">
            Información de la Solicitud N° {requestNumber} Estado: {requestStatus}
          </H2>
          {!isEditing && (
            <Button
              variant="primary"
              size="sm"
              onClick={() => setIsEditing(!isEditing)}
              icon={<Edit2 className="size-4" />}
            >
              Editar
            </Button>
          )}
        </div>
        <Separator />
      </div>
      <div className="flex flex-1 flex-col gap-3">
        {loading ? (
          <div className="flex h-40 items-center justify-center">
            <Loader2 className="mr-2 size-4 animate-spin" />
          </div>
        ) : isEditing ? (
          <EditSocialOrganizationRequestForm 
            onSubmit={handleEditSubmit} 
            onCancel={() => setIsEditing(false)}
            defaultValues={socialOrganizationRequestData}
          />
        ) : (
          <>
            <Card className="p-5">
              <CardContent className="flex flex-row items-center gap-3">
                <H2 className="text-base font-semibold">
                  ¿La Organización cuenta con Personalidad Jurídica?
                </H2>
                <H2 className="text-base font-normal">Sí</H2>
              </CardContent>
            </Card>

            {sections.map((section, index) => (
              <Card key={index} className="gap-5 p-5">
                <Accordion
                  type="single"
                  collapsible
                  className="w-full"
                  defaultValue={`item-${index}`}
                >
                  <AccordionItem value={`item-${index}`}>
                    <AccordionTrigger className="p-0">
                      <H2 className="text-base font-semibold">{section.title}</H2>
                    </AccordionTrigger>
                    <AccordionContent className="mt-5 flex flex-col gap-4 text-balance">
                      {splitIntoPairs(section.rows, 2).map((rowPair, pairIndex) => (
                        <>
                          <Separator />
                          <div key={pairIndex} className="flex flex-row gap-3">
                            {rowPair.map((row, i) => (
                              <span key={i} className={rowPair.length === 1 ? 'w-full' : 'w-1/2'}>
                                <div className="flex flex-row">
                                  <span className="w-1/2">
                                    <H3 className="font-semibold text-secondary-foreground">
                                      {row.label}
                                    </H3>
                                  </span>
                                  <H3 className="font-normal">{row.value}</H3>
                                </div>
                              </span>
                            ))}
                          </div>
                        </>
                      ))}
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </Card>
            ))}
          </>
        )}
      </div>
    </div>
  )
}
