import { cn } from 'ui/lib/utils'

import { Skeleton } from './skeleton'

interface StatCardSkeletonProps {
  className?: string
}

export const StatCardSkeleton = ({ className }: StatCardSkeletonProps) => {
  return (
    <div
      className={cn('flex items-center gap-3 p-4 bg-card rounded-lg border shadow-sm', className)}
    >
      <div className="flex size-12 items-center justify-center rounded-lg bg-primary/30">
        <Skeleton className="size-12 rounded-md" />
      </div>

      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-5 w-16" />
      </div>
    </div>
  )
}
