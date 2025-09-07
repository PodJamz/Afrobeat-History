export interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  date: string; // ISO date string or year
  category: string;
  tags: string[];
  media: MediaItem[];
  wikipediaLink?: string;
  relatedEvents?: string[]; // IDs of related events
  significance: 'high' | 'medium' | 'low';
}

export interface MediaItem {
  id: string;
  type: 'youtube' | 'image' | 'audio';
  url: string;
  title: string;
  caption?: string;
  thumbnail?: string;
  duration?: string; // For videos/audio
  width?: number;
  height?: number;
}

export interface TimelineData {
  events: TimelineEvent[];
  categories: Category[];
  metadata: TimelineMetadata;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  color: string;
  icon?: string;
}

export interface TimelineMetadata {
  title: string;
  description: string;
  version: string;
  lastUpdated: string;
  totalEvents: number;
  dateRange: {
    start: string;
    end: string;
  };
}

export interface SearchFilters {
  query?: string;
  categories?: string[];
  dateRange?: {
    start: string;
    end: string;
  };
  tags?: string[];
  significance?: ('high' | 'medium' | 'low')[];
}

export interface TimelineState {
  events: TimelineEvent[];
  filteredEvents: TimelineEvent[];
  selectedEvent: TimelineEvent | null;
  filters: SearchFilters;
  loading: boolean;
  error: string | null;
}
