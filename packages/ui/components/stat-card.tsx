import { LucideIcon } from 'lucide-react'

import { cn } from 'ui/lib/utils'

interface StatCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  className?: string
}

export const StatCard = ({
  title,
  value,
  icon: Icon,
  className,
}: StatCardProps) => {
  return (
    <div className={cn(
      'flex items-center gap-3 p-4 bg-card rounded-lg border shadow-sm hover:shadow-md transition-shadow duration-200',
      className
    )}>
      <div className="flex size-12 items-center justify-center rounded-lg bg-primary/50">
        <Icon className="size-6 text-white" />
      </div>
      
      <div className="flex flex-1 flex-col">
        <h3 className="mb-1 text-sm font-normal leading-none text-muted-foreground">
          {title}
        </h3>
        <div className="text-lg font-bold text-card-foreground">
          {value}
        </div>
      </div>
    </div>
  )
}