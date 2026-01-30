'use client'

import { TooltipContent } from 'ui'
import { cn } from 'ui/lib/utils'

interface TooltipMessageProps {
  side?: 'top' | 'bottom' | 'left' | 'right'
  text: string
}

export function TooltipMessage({ side = 'right', text }: TooltipMessageProps) {
  return (
    <TooltipContent
      side={side}
      align="center"
      sideOffset={8}
      avoidCollisions={false}
      className={cn(
        'relative overflow-visible rounded-md px-3 py-2 text-xs font-medium shadow-md leading-snug',
        'bg-secondary text-white',
        'max-w-[380px] break-words whitespace-normal',
        "before:content-[''] before:absolute before:block before:size-2.5 before:rotate-45 before:bg-secondary",
        'data-[side=right]:before:left-0 data-[side=right]:before:top-1/2 data-[side=right]:before:-translate-x-[5px] data-[side=right]:before:-translate-y-1/2',
        'data-[side=left]:before:right-0 data-[side=left]:before:top-1/2 data-[side=left]:before:translate-x-1/2 data-[side=left]:before:-translate-y-1/2',
        'data-[side=top]:before:bottom-0 data-[side=top]:before:left-1/2 data-[side=top]:before:-translate-x-1/2 data-[side=top]:before:translate-y-1/2',
        'data-[side=bottom]:before:top-0 data-[side=bottom]:before:left-1/2 data-[side=bottom]:before:-translate-x-1/2 data-[side=bottom]:before:-translate-y-1/2',
        'data-[side=right]:ml-1 data-[side=left]:mr-1 data-[side=top]:mb-1 data-[side=bottom]:mt-1',
      )}
    >
      <p className="font-normal">{text}</p>
    </TooltipContent>
  )
}
