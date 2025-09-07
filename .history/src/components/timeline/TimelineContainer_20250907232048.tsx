'use client'

import { useState, useEffect } from 'react'
import { TimelineEvent } from '@/types/timeline'
import { TimelineAxis } from './TimelineAxis'
import { EventCard } from './EventCard'
import { LoadingSpinner } from '@/components/ui/loading-spinner'

// Content loading function - implements the content management system from Story 1.4
async function loadTimelineData(): Promise<TimelineEvent[]> {
  try {
    const response = await fetch('/data/timeline-events.json')
    const data = await response.json()
    return data.events || []
  } catch (error) {
    console.error('Failed to load timeline data:', error)
    return []
  }
}

export function TimelineContainer() {
  const [events, setEvents] = useState<TimelineEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedEvent, setSelectedEvent] = useState<TimelineEvent | null>(null)

  useEffect(() => {
    // Load timeline data from the content management system (Story 1.4)
    const loadTimeline = async () => {
      setLoading(true)
      try {
        const timelineEvents = await loadTimelineData()
        setEvents(timelineEvents)
      } catch (error) {
        console.error('Failed to load timeline:', error)
        setEvents([])
      } finally {
        setLoading(false)
      }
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
            <div className="text-2xl font-bold text-primary">
              {events.length > 0 ? `${Math.min(...events.map(e => parseInt(e.date)))}-${Math.max(...events.map(e => parseInt(e.date)))}` : 'TBD'}
            </div>
            <div className="text-sm text-muted-foreground">Time Span</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary">
              {new Set(events.map(e => e.category)).size}
            </div>
            <div className="text-sm text-muted-foreground">Categories</div>
          </div>
        </div>
      </div>
    </div>
  )
}
