import { Eye, EyeOff, X } from 'lucide-react'
import * as React from 'react'

import { cn } from '../lib/utils'

export interface PasswordInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onClear?: () => void
  icon?: React.ReactNode
}

const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className, onClear, icon, ...props }, ref) => {
    const [showPassword, setShowPassword] = React.useState(false)
    const showClearButton = onClear && typeof props.value === 'string' && props.value.length > 0

    const togglePasswordVisibility = () => {
      setShowPassword((prev) => !prev)
    }

    return (
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            {icon}
          </div>
        )}
        <input
          type={showPassword ? 'text' : 'password'}
          className={cn(
            'flex w-full rounded-md border border-input bg-white px-3 py-2 pr-10 text-sm font-normal transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-40',
            icon ? 'pl-10' : '',
            className,
          )}
          ref={ref}
          {...props}
        />
        <div className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-1">
          {showClearButton && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                onClear()
              }}
              className="flex items-center justify-center"
              tabIndex={-1}
            >
              <X className="size-4 stroke-muted-foreground hover:stroke-destructive" />
            </button>
          )}
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="flex items-center justify-center text-muted-foreground hover:text-foreground"
            tabIndex={-1}
            aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          >
            {showPassword ? (
              <EyeOff className="size-4" />
            ) : (
              <Eye className="size-4" />
            )}
          </button>
        </div>
      </div>
    )
  },
)
PasswordInput.displayName = 'PasswordInput'

export { PasswordInput }
