'use client'

import { ArrowUpDown } from 'lucide-react'

import { Button, Tooltip, TooltipMessage, TooltipTrigger } from 'ui'

interface ReorderRowsButtonProps {
  handleChangeOrderButton: () => void
  loading?: boolean
}

export function ReorderRowsButton({ handleChangeOrderButton, loading }: ReorderRowsButtonProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="secondary"
          className="px-4 py-2"
          onClick={handleChangeOrderButton}
          loading={loading}
        >
          <ArrowUpDown size={20} />
        </Button>
      </TooltipTrigger>
      <TooltipMessage
        text="Haz click aquí para guardar el nuevo orden de las etiquetas. Si sales sin guardar, se
          mantendrá el orden anterior."
        side="left"
      />
    </Tooltip>
  )
}
