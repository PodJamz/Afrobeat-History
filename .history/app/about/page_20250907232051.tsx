import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Music, Users, BookOpen, Globe, ArrowLeft } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </Button>

        <h1 className="text-4xl font-bold mb-4">About Afrobeat History</h1>
        <p className="text-xl text-muted-foreground max-w-3xl">
          An interactive journey through the origins and evolution of Afrobeat music,
          celebrating the legacy of Fela Kuti and the cultural movement that changed global music.
        </p>
      </div>

      {/* What is Afrobeat */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Music className="h-6 w-6 text-primary" />
            What is Afrobeat?
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            Afrobeat is a music genre that emerged in West Africa during the 1960s and 1970s,
            pioneered by Nigerian musician Fela Anikulapo Kuti. It represents a unique fusion of
            traditional African rhythms, jazz, funk, and highlife music.
          </p>
          <p className="text-muted-foreground">
            More than just a musical style, Afrobeat became a powerful voice for social and
            political change, addressing issues of corruption, colonialism, and social justice
            through its revolutionary sound and provocative lyrics.
          </p>
        </CardContent>
      </Card>

      {/* Key Figures */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              Fela Kuti
            </CardTitle>
            <CardDescription>The Pioneer of Afrobeat</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Fela Anikulapo Kuti (1938-1997) was a Nigerian musician, composer, and political
              activist. He began his musical career in London, studying trumpet and classical
              music, before returning to Nigeria to create Afrobeat.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Music className="h-5 w-5 text-primary" />
              Tony Allen
            </CardTitle>
            <CardDescription>The Master Drummer</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Tony Allen (1940-2020) was the legendary drummer who collaborated with Fela Kuti
              and played a crucial role in developing Afrobeat's distinctive rhythmic patterns.
              His innovative drumming style influenced countless musicians worldwide.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Project Goals */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-primary" />
            Project Goals
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
              <span>Educate audiences about Afrobeat's rich history and cultural significance</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
              <span>Preserve and celebrate the legacy of Fela Kuti and other pioneers</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
              <span>Create an engaging, accessible platform for music education</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
              <span>Support academic use in music, history, and cultural studies</span>
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* Call to Action */}
      <div className="text-center bg-muted rounded-lg p-8">
        <h3 className="text-2xl font-semibold mb-4">Ready to Explore?</h3>
        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
          Dive into the interactive timeline to discover the fascinating story of Afrobeat
          music and its profound impact on culture and society.
        </p>
        <Button asChild size="lg">
          <Link href="/timeline" className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            Explore the Timeline
          </Link>
        </Button>
      </div>
    </div>
  )
}
