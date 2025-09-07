import { Suspense } from 'react'
import { TimelineContainer } from '@/components/timeline/TimelineContainer'
import { TimelineHeader } from '@/components/timeline/TimelineHeader'
import { LoadingSpinner } from '@/components/ui/loading-spinner'

export default function TimelinePage() {
  return (
    <div className="min-h-screen bg-background">
      <TimelineHeader />

      <Suspense fallback={<LoadingSpinner />}>
        <TimelineContainer />
      </Suspense>
    </div>
  )
}
