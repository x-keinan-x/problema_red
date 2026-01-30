import * as React from 'react'

import { cn } from '../lib/utils'
import { Label } from './label'
import { Switch, type SwitchProps } from './switch'

export interface StackedSwitchProps extends SwitchProps {
  label: string
  className?: string
}

export const StackedSwitch = ({ label, className, ...props }: StackedSwitchProps) => {
  return (
    <div className={cn('flex flex-col items-start justify-start p-4', className)}>
      <div className="w-full space-y-2">
        <Label className="block text-base">{label}</Label>
        <Switch {...props} />
      </div>
    </div>
  )
}

export default StackedSwitch


