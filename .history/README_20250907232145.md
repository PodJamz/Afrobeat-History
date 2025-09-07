# Afrobeat History - Interactive Timeline

An interactive multimedia web application that explores the origins and evolution of Afrobeat music through a visual timeline featuring Fela Kuti and the Afrobeat movement.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

### Build for Production
```bash
# Build static export
npm run build

# The static files will be in the `out` directory
```

## 📋 Project Structure

```
afrobeat-history/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Home page
│   ├── layout.tsx         # Root layout
│   └── timeline/          # Timeline page
├── src/
│   ├── components/        # React components
│   │   ├── ui/           # Shadcn UI components
│   │   └── timeline/     # Timeline-specific components
│   ├── lib/              # Utility functions
│   ├── styles/           # Global styles
│   └── types/            # TypeScript type definitions
├── public/                # Static assets
│   └── data/             # Timeline content (JSON)
├── docs/                  # BMad-Method documentation
└── stories/               # User story files
```

## 🎯 Features

### Core Features (MVP)
- **Interactive Timeline**: Horizontal scrolling timeline with event cards
- **Multimedia Integration**: YouTube videos, images, and audio samples
- **Content Management**: JSON-based content system for easy updates
- **Responsive Design**: Mobile-first design for all devices
- **Search & Filtering**: Find events by artist, theme, or date range
- **Accessibility**: WCAG AA compliance with screen reader support

### Technical Features
- **Static Export**: No backend required, deploy to any static hosting
- **Performance Optimized**: <3s load time with lazy loading
- **TypeScript**: Full type safety throughout the application
- **Modern Stack**: Next.js 15, React 18, Tailwind CSS

## 🛠️ Technology Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn UI
- **Animations**: Framer Motion
- **Icons**: Lucide React

### Development Tools
- **Build Tool**: Next.js (webpack)
- **Testing**: Jest + React Testing Library
- **E2E Testing**: Playwright
- **Linting**: ESLint
- **Type Checking**: TypeScript

## 📊 User Stories Progress

### ✅ Completed
- **Story 1.1**: Interactive Timeline Foundation
- **Story 1.4**: Content Management System

### 🚧 In Progress
- **Story 1.2**: Event Cards System
- **Story 1.3**: Multimedia Integration

### 📋 Planned
- **Story 1.5**: Search and Filtering
- **Story 1.6**: Media Lightbox Feature
- **Story 1.7**: WCAG Accessibility Compliance
- **Story 1.8**: Performance Optimization

## 🎨 Design System

### Colors
- Primary: Blue (#3B82F6)
- Secondary: Gray (#6B7280)
- Accent: Green (#10B981)

### Typography
- Font Family: Inter (Google Fonts)
- Headings: Bold, 1.5 line height
- Body: Regular, 1.6 line height

### Components
- Button variants: default, outline, ghost
- Card components: standard, with header/footer
- Loading states: spinner with consistent sizing
- Form elements: accessible and responsive

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🔧 Development Scripts

```bash
# Development
npm run dev              # Start development server
npm run build           # Build for production
npm run start           # Start production server
npm run lint            # Run ESLint
npm run type-check      # Run TypeScript type checking

# Testing
npm run test            # Run unit tests
npm run test:watch      # Run tests in watch mode
npm run test:e2e        # Run E2E tests
```

## 🚀 Deployment

### Static Hosting (Recommended)
```bash
npm run build
# Deploy the `out` directory to:
# - Vercel
# - Netlify
# - GitHub Pages
# - AWS S3 + CloudFront
```

### Environment Variables
Create `.env.local`:
```env
# Add any environment variables here
# For now, none are required for the static version
```

## 📚 Documentation

### BMad-Method Documentation
- `docs/epic-1-afrobeat-timeline-development.md` - Epic overview
- `stories/` - Individual user story files
- `docs/issues.md` - Development issue tracking

### Technical Documentation
- `src/types/timeline.ts` - TypeScript interfaces
- `public/data/timeline-events.json` - Sample content structure

## 🤝 Contributing

This project follows the BMad-Method development workflow:

1. Check existing user stories in `stories/`
2. Create new issues in `docs/issues.md`
3. Follow the established coding patterns
4. Update documentation as you work

## 📄 License

This project is part of the Afrobeat History educational initiative. Content is curated from public domain and licensed sources.

## 🎵 About Afrobeat

Afrobeat is a music genre that originated in West Africa in the 1960s, pioneered by Nigerian musician Fela Kuti. It combines traditional African rhythms with American funk and jazz, creating a unique sound that became a powerful voice for social and political change.

This interactive timeline explores:
- Fela Kuti's early years in London
- The formation of Koola Lobitos and Nigeria 70
- The coinage of the term "Afrobeat"
- The genre's political and social impact
- Its influence on global music
