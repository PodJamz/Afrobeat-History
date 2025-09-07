'use client'

import { useState, useEffect } from 'react'
import { TimelineEvent } from '@/types/timeline'
import { TimelineAxis } from './TimelineAxis'
import { EventCard } from './EventCard'
import { LoadingSpinner } from '@/components/ui/loading-spinner'

// Sample data for development - this will be replaced by the content management system
const sampleEvents: TimelineEvent[] = [
  {
    id: '1',
    title: 'Fela Kuti\'s London Years',
    description: 'Fela Anikulapo Kuti begins his musical journey in London, studying music and trumpet at Trinity College of Music.',
    date: '1960',
    category: 'origins',
    tags: ['Fela Kuti', 'London', 'education'],
    media: [],
    significance: 'high'
  },
  {
    id: '2',
    title: 'Formation of Koola Lobitos',
    description: 'Fela forms his first band, Koola Lobitos, blending African rhythms with jazz and funk influences.',
    date: '1961',
    category: 'origins',
    tags: ['Koola Lobitos', 'band formation'],
    media: [],
    significance: 'high'
  },
  {
    id: '3',
    title: 'Return to Nigeria',
    description: 'Fela returns to Nigeria and transforms Koola Lobitos into Nigeria 70, incorporating more African elements.',
    date: '1963',
    category: 'development',
    tags: ['Nigeria', 'band evolution'],
    media: [],
    significance: 'high'
  }
]

export function TimelineContainer() {
  const [events, setEvents] = useState<TimelineEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedEvent, setSelectedEvent] = useState<TimelineEvent | null>(null)

  useEffect(() => {
    // Simulate loading timeline data
    const loadTimeline = async () => {
      setLoading(true)
      // In production, this would load from the content management system
      await new Promise(resolve => setTimeout(resolve, 1000))
      setEvents(sampleEvents)
      setLoading(false)
    }

    loadTimeline()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <LoadingSpinner size="lg" className="mb-4" />
          <p className="text-muted-foreground">Loading Afrobeat timeline...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Timeline Title */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2">The Evolution of Afrobeat</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          From Fela Kuti's London education to the global spread of Afrobeat music,
          explore the key moments that shaped this revolutionary genre.
        </p>
      </div>

      {/* Timeline Container */}
      <div className="relative">
        {/* Timeline Axis */}
        <TimelineAxis events={events} />

        {/* Events Grid */}
        <div className="mt-8 space-y-8">
          {events.map((event, index) => (
            <EventCard
              key={event.id}
              event={event}
              isEven={index % 2 === 0}
              onSelect={setSelectedEvent}
              isSelected={selectedEvent?.id === event.id}
            />
          ))}
        </div>
      </div>

      {/* Timeline Stats */}
      <div className="mt-12 bg-muted rounded-lg p-6 text-center">
        <h3 className="text-lg font-semibold mb-4">Timeline Overview</h3>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <div className="text-2xl font-bold text-primary">{events.length}</div>
            <div className="text-sm text-muted-foreground">Key Events</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary">1960-2024</div>
            <div className="text-sm text-muted-foreground">Time Span</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary">3</div>
            <div className="text-sm text-muted-foreground">Categories</div>
          </div>
        </div>
      </div>
    </div>
  )
}
