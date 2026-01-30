import { X } from 'lucide-react'
import * as React from 'react'

import { cn } from '../lib/utils'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onClear?: () => void
  icon?: React.ReactNode
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, onClear, icon, ...props }, ref) => {
    const showClearButton = onClear && typeof props.value === 'string' && props.value.length > 0

    return (
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            {icon}
          </div>
        )}
        <input
          type={type}
          className={cn(
            'bg-white flex w-full rounded-md border border-input px-3 py-2 text-sm font-normal transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-40 disabled:bg-muted',
            icon ? 'pl-10' : '',
            className,
          )}
          ref={ref}
          {...props}
        />
        {showClearButton && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              onClear()
            }}
            className="absolute right-3 top-0 flex h-full items-center"
            tabIndex={-1}
          >
            <X className="size-4 stroke-muted-foreground hover:stroke-destructive" />
          </button>
        )}
      </div>
    )
  },
)
Input.displayName = 'Input'

export { Input }
