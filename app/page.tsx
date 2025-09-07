import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Music, Clock, BookOpen, Play } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Afrobeat History
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
          Explore the origins and evolution of Afrobeat music through an interactive multimedia timeline
          featuring Fela Kuti and the cultural movement that changed music forever.
        </p>
        <div className="flex gap-4 justify-center">
          <Button asChild size="lg" className="text-lg px-8">
            <Link href="/timeline">
              <Play className="mr-2 h-5 w-5" />
              Explore Timeline
            </Link>
          </Button>
          <Button variant="outline" asChild size="lg" className="text-lg px-8">
            <Link href="/about">
              <BookOpen className="mr-2 h-5 w-5" />
              Learn More
            </Link>
          </Button>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <Card className="text-center">
          <CardHeader>
            <Music className="h-12 w-12 mx-auto mb-4 text-primary" />
            <CardTitle>Rich Multimedia</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Experience Afrobeat through embedded videos, historical images, and audio samples
              from the artists who shaped this revolutionary music genre.
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <Clock className="h-12 w-12 mx-auto mb-4 text-primary" />
            <CardTitle>Interactive Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Navigate through decades of musical evolution with our intuitive timeline interface.
              Filter by artists, themes, and time periods to focus on what interests you most.
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <BookOpen className="h-12 w-12 mx-auto mb-4 text-primary" />
            <CardTitle>Educational Content</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Curated articles, biographical information, and historical context from reliable
              sources including Wikipedia and music journalism archives.
            </CardDescription>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="bg-muted rounded-lg p-6 text-center">
        <h3 className="text-2xl font-semibold mb-4">Timeline Highlights</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <div className="text-3xl font-bold text-primary">1960s</div>
            <div className="text-sm text-muted-foreground">Origins</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">1970s</div>
            <div className="text-sm text-muted-foreground">Golden Era</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">50+</div>
            <div className="text-sm text-muted-foreground">Key Events</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">100+</div>
            <div className="text-sm text-muted-foreground">Media Items</div>
          </div>
        </div>
      </div>
    </div>
  )
}
