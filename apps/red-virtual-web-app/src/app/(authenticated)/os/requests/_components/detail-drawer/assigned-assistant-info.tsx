'use client'

import { Loader2 } from 'lucide-react'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Card,
  H2,
  H3,
  Separator,
} from 'ui'

import { SocialAssistantData } from '../../_fetchers/list-social-assistants.fetcher'
import { splitIntoPairs } from '../../_utils/layout.utils'

interface AssignedAssistantInfoProps {
  assignedUser: SocialAssistantData | null
  loading?: boolean
}

export function AssignedAssistantInfo({ assignedUser, loading }: AssignedAssistantInfoProps) {
  return (
    <div className="flex flex-col gap-4">
      <H2 className="text-lg font-semibold">Trabajadora Social</H2>
      <Separator />
      
      {loading ? (
        <div className="flex h-40 items-center justify-center">
          <Loader2 className="mr-2 size-4 animate-spin" />
        </div>
      ) : assignedUser ? (
        (() => {
          const assignedAssistantSections = [
            {
              title: 'Trabajadora Social Asignada',
              rows: [
                { label: 'Rut', value: assignedUser.rut },
                { label: 'Nombres', value: assignedUser.firstName },
                { label: 'Apellido Paterno', value: assignedUser.fatherLastName },
                { label: 'Apellido Materno', value: assignedUser.motherLastName },
                { label: 'Teléfono', value: assignedUser.phone },
                { label: 'Email', value: assignedUser.email },
              ],
            },
          ]

          return assignedAssistantSections.map((section, index) => (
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
                                  <H3 className="font-medium text-gray-600">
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
          ))
        })()
      ) : (
        <Card className="gap-5 p-5">
          <div className="flex h-20 items-center justify-center">
            <H3 className="font-normal">No hay trabajadora social asignada</H3>
          </div>
        </Card>
      )}
    </div>
  )
}
