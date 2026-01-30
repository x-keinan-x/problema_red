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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from 'ui'

import { SocialAssistantData } from '../../_fetchers/list-social-assistants.fetcher'
import { SocialAssistantTableRow } from './social-assistant-table-row'

interface SocialAssistantsTableProps {
  socialAssistants: SocialAssistantData[] | undefined
  isLoadingSocialAssistants: boolean
  assignedUser: SocialAssistantData | null
  isAssigning: boolean
  onAssignAssistant: (assistantId: string) => void
}

export function SocialAssistantsTable({
  socialAssistants,
  isLoadingSocialAssistants,
  assignedUser,
  isAssigning,
  onAssignAssistant,
}: SocialAssistantsTableProps) {
  return (
    <Card className="gap-5 p-5">
      <Accordion
        type="single"
        collapsible
        className="w-full"
        defaultValue="assign-assistant"
      >
        <AccordionItem value="assign-assistant">
          <AccordionTrigger className="p-0">
            <H2 className="text-base font-semibold">Asignar Trabajadora Social Responsable</H2>
          </AccordionTrigger>
          <AccordionContent className="mt-5">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-24">Rut Trabajadora</TableHead>
                  <TableHead className="w-32">Nombres</TableHead>
                  <TableHead className="w-32">Apellido Paterno</TableHead>
                  <TableHead className="w-32">Apellido Materno</TableHead>
                  <TableHead className="w-20 text-center">Acción</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoadingSocialAssistants ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center">
                      <div className="flex h-20 items-center justify-center">
                        <Loader2 className="size-4 animate-spin" />
                      </div>
                    </TableCell>
                  </TableRow>
                ) : socialAssistants && socialAssistants.length > 0 ? (
                  socialAssistants.map((assistant) => (
                    <SocialAssistantTableRow
                      key={assistant.id}
                      assistant={assistant}
                      assignedUser={assignedUser}
                      isAssigning={isAssigning}
                      onAssignAssistant={onAssignAssistant}
                    />
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center">
                      <div className="flex h-20 items-center justify-center">
                        <H3 className="font-normal">No hay trabajadoras sociales disponibles</H3>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </Card>
  )
}
