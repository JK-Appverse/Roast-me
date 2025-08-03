import { Skeleton } from "@/components/ui/skeleton"

export function RoastSkeleton() {
  return (
    <div className="w-full text-center space-y-4">
      <Skeleton className="h-8 w-48 mx-auto" />
      <div className="space-y-2">
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-5/6 mx-auto" />
      </div>
       <Skeleton className="h-6 w-32 mx-auto" />
    </div>
  )
}
