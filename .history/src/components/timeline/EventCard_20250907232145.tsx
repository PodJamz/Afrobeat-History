import { motion } from 'framer-motion'
import { TimelineEvent } from '@/types/timeline'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ExternalLink, Youtube, Image as ImageIcon, Music } from 'lucide-react'

interface EventCardProps {
  event: TimelineEvent
  isEven: boolean
  onSelect: (event: TimelineEvent) => void
  isSelected: boolean
}

export function EventCard({ event, isEven, onSelect, isSelected }: EventCardProps) {
  const getSignificanceColor = (significance: string) => {
    switch (significance) {
      case 'high': return 'bg-red-500'
      case 'medium': return 'bg-yellow-500'
      case 'low': return 'bg-green-500'
      default: return 'bg-gray-500'
    }
  }

  const getMediaIcon = (type: string) => {
    switch (type) {
      case 'youtube': return <Youtube className="h-4 w-4" />
      case 'image': return <ImageIcon className="h-4 w-4" />
      case 'audio': return <Music className="h-4 w-4" />
      default: return <ExternalLink className="h-4 w-4" />
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`flex items-center ${isEven ? 'flex-row' : 'flex-row-reverse'}`}
    >
      {/* Timeline connector */}
      <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full border-4 border-background shadow-sm flex items-center justify-center">
        <div className={`w-2 h-2 rounded-full ${getSignificanceColor(event.significance)}`}></div>
      </div>

      {/* Event card */}
      <div className={`flex-1 ${isEven ? 'ml-8' : 'mr-8'}`}>
        <Card
          className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
            isSelected ? 'ring-2 ring-primary' : ''
          }`}
          onClick={() => onSelect(event)}
        >
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="text-lg mb-2">{event.title}</CardTitle>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                  <span className="font-medium">{event.date}</span>
                  <Badge variant="secondary" className="text-xs">
                    {event.category}
                  </Badge>
                  <div className={`w-2 h-2 rounded-full ${getSignificanceColor(event.significance)}`}></div>
                </div>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              {event.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1 mb-4">
              {event.tags.map((tag, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>

            {/* Media indicators */}
            {event.media.length > 0 && (
              <div className="flex items-center gap-2 mb-4">
                <span className="text-sm font-medium">Media:</span>
                <div className="flex gap-1">
                  {event.media.map((media, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-1 px-2 py-1 bg-muted rounded-md text-xs"
                    >
                      {getMediaIcon(media.type)}
                      <span>{media.type}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                View Details
              </Button>
              {event.wikipediaLink && (
                <Button variant="ghost" size="sm" asChild>
                  <a
                    href={event.wikipediaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1"
                  >
                    <ExternalLink className="h-3 w-3" />
                    Wikipedia
                  </a>
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  )
}
