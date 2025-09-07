import { TimelineEvent } from '@/types/timeline'

interface TimelineAxisProps {
  events: TimelineEvent[]
}

export function TimelineAxis({ events }: TimelineAxisProps) {
  // Group events by decade for the axis
  const decades = events.reduce((acc, event) => {
    const year = parseInt(event.date)
    const decade = Math.floor(year / 10) * 10
    const decadeKey = `${decade}s`

    if (!acc[decadeKey]) {
      acc[decadeKey] = []
    }
    acc[decadeKey].push(event)
    return acc
  }, {} as Record<string, TimelineEvent[]>)

  const sortedDecades = Object.keys(decades).sort()

  return (
    <div className="relative">
      {/* Main timeline line */}
      <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-primary/20"></div>

      {/* Decade markers */}
      <div className="flex justify-between items-center mb-8">
        {sortedDecades.map((decade, index) => (
          <div key={decade} className="flex flex-col items-center">
            {/* Timeline dot */}
            <div className="w-4 h-4 bg-primary rounded-full border-4 border-background shadow-sm"></div>

            {/* Decade label */}
            <div className="mt-2 text-sm font-medium text-primary">
              {decade}
            </div>

            {/* Event count */}
            <div className="text-xs text-muted-foreground">
              {decades[decade].length} event{decades[decade].length !== 1 ? 's' : ''}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
