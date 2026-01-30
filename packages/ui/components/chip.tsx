import { cva, type VariantProps } from 'class-variance-authority'
import { X } from 'lucide-react'
import * as React from 'react'

import { cn } from '../lib/utils'

// eslint-disable-next-line tailwindcss/no-custom-classname
const chipVariants = cva(
  'inline-flex select-none items-center justify-center rounded-full font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default: 'bg-slate-100 text-slate-900 hover:bg-slate-200',
        primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/90',
        success: 'bg-green-100 text-green-800 hover:bg-green-200',
        warning: 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200',
        destructive: 'bg-red-100 text-red-800 hover:bg-red-200',
        outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
      },
      size: {
        sm: 'h-6 px-2 text-xs',
        default: 'h-7 px-3 text-sm',
        lg: 'h-8 px-4 text-sm',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ChipProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof chipVariants> {
  children: React.ReactNode
  onDelete?: () => void
  disabled?: boolean
}

export const Chip = React.forwardRef<HTMLDivElement, ChipProps>(
  ({ children, variant, size, className, onDelete, disabled, onClick, ...props }, ref) => {
    const handleDelete = (e: React.MouseEvent) => {
      e.stopPropagation()
      if (!disabled && onDelete) {
        onDelete()
      }
    }

    const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
      if (!disabled && onClick) {
        onClick(e)
      }
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (disabled) return

      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        if (onClick) {
          onClick(e as unknown as React.MouseEvent<HTMLDivElement>)
        }
      }

      if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault()
        if (onDelete) {
          onDelete()
        }
      }
    }

    return (
      <div
        ref={ref}
        className={cn(
          chipVariants({ variant, size }),
          {
            'opacity-50 cursor-not-allowed': disabled,
            'cursor-pointer': onClick && !disabled,
          },
          className,
        )}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        tabIndex={disabled ? -1 : onClick || onDelete ? 0 : -1}
        {...(onClick && { role: 'button' })}
        {...(disabled && { 'aria-disabled': true })}
        {...props}
      >
        <span className="truncate">{children}</span>
        {onDelete && (
          <button
            type="button"
            onClick={handleDelete}
            disabled={disabled}
            // eslint-disable-next-line tailwindcss/no-custom-classname
            className="ml-1 rounded-full p-0.5 hover:bg-black/10 focus:outline-none focus:ring-1 focus:ring-ring"
            aria-label="Remove"
            tabIndex={-1}
          >
            <X className="size-3" />
          </button>
        )}
      </div>
    )
  },
)

Chip.displayName = 'Chip'
