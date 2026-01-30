'use client'

import { CheckCircle2 } from 'lucide-react'

import { Button, TableCell, TableRow } from 'ui'

import { SocialAssistantData } from '../../_fetchers/list-social-assistants.fetcher'

interface SocialAssistantTableRowProps {
  assistant: SocialAssistantData
  assignedUser: SocialAssistantData | null
  isAssigning: boolean
  onAssignAssistant: (assistantId: string) => void
}

export function SocialAssistantTableRow({
  assistant,
  assignedUser,
  isAssigning,
  onAssignAssistant,
}: SocialAssistantTableRowProps) {
  const isAssigned = assignedUser?.id === assistant.id
  const isOtherAssistant = Boolean(assignedUser && !isAssigned)

  return (
    <TableRow key={assistant.id}>
      <TableCell>{assistant.rut}</TableCell>
      <TableCell>{assistant.firstName}</TableCell>
      <TableCell>{assistant.fatherLastName}</TableCell>
      <TableCell>{assistant.motherLastName}</TableCell>
      <TableCell className="text-center">
        <div className="flex justify-center">
          <Button
            size="sm"
            variant={isAssigned ? 'primary' : 'outline'}
            onClick={() => onAssignAssistant(assistant.id)}
            disabled={isOtherAssistant || isAssigning}
            loading={isAssigning && isAssigned}
            className="flex items-center gap-1 px-2 py-1 text-xs"
          >
            <CheckCircle2 className="size-4" />
            Asignar
          </Button>
        </div>
      </TableCell>
    </TableRow>
  )
}
