import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Music, Home, Search, Filter } from 'lucide-react'

export function TimelineHeader() {
  return (
    <header className="bg-background border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo/Title */}
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Music className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-xl font-bold">Afrobeat History</h1>
                <p className="text-sm text-muted-foreground">Interactive Timeline</p>
              </div>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Button variant="ghost" asChild>
              <Link href="/" className="flex items-center gap-2">
                <Home className="h-4 w-4" />
                Home
              </Link>
            </Button>

            <Button variant="ghost" className="flex items-center gap-2">
              <Search className="h-4 w-4" />
              Search
            </Button>

            <Button variant="ghost" className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="md:hidden">
            <Music className="h-5 w-5" />
          </Button>
        </div>

        {/* Timeline Controls */}
        <div className="mt-4 flex items-center gap-4 overflow-x-auto pb-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Navigate:</span>
            <Button variant="outline" size="sm">1960s</Button>
            <Button variant="outline" size="sm">1970s</Button>
            <Button variant="outline" size="sm">1980s</Button>
            <Button variant="outline" size="sm">1990s</Button>
            <Button variant="outline" size="sm">2000s</Button>
          </div>
        </div>
      </div>
    </header>
  )
}
