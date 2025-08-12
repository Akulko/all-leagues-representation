# Sports Leagues Vue.js App - Development Plan

## Project Overview
Build a single-page Vue.js 3 application using TypeScript and Composition API to display sports leagues data with filtering capabilities and season badge functionality.

## Tech Stack
- Vue.js 3 (Script Setup + Composition API)
- TypeScript
- RSBuild (for build tooling, if problematic - use Vite instead)
- CSS3 (responsive design - consider breakpoints approach)
- Axios (for API calls)
- Vue Router (initial structure for scaling purposes in future, now just to show main page and to handle 404 page)
- Vitest for tests

## API Endpoints
1. **All Leagues**: `https://www.thesportsdb.com/api/v1/json/3/all_leagues.php`
2. **Season Badge**: `https://www.thesportsdb.com/api/v1/json/3/search_all_seasons.php?badge=1&id=<id>`

## Core Features

### 1. Data Display
- Fetch and display sports leagues
- Show fields: `strLeague`, `strSport`, `strLeagueAlternate`
- Clickable league items that fetch season badges

### 2. Filtering & Search
- Search bar for filtering leagues by name
- Dropdown filter by sport type
- Real-time filtering without API calls

### 3. Caching System
- Cache API responses to avoid repeat calls
- Implement in-memory caching for session duration

### 4. Responsive Design
- Mobile-first approach
- Flexible grid/list layout
- Functional UI prioritized over visual enhancements

## Project Structure
```
src/
├── components/
│   ├── LeagueCard.vue          # Individual league display
│   ├── LeaguesList.vue         # Main leagues container
│   ├── SearchBar.vue           # Search functionality
│   ├── SportFilter.vue         # Sport type dropdown
│   └── SeasonBadge.vue         # Season badge modal/display
├── composables/
│   ├── useApi.ts               # API calls and caching
│   ├── useLeagues.ts           # Leagues data management
│   └── useFilters.ts           # Search and filter logic
├── types/
│   └── api.ts                  # TypeScript interfaces
├── utils/
│   └── cache.ts                # Caching utilities
├── App.vue                     # Main app component
└── main.ts                     # App entry point
```

## Implementation Phases

### Phase 1: Project Setup & Basic Structure
- Initialize Vue 3 + TypeScript project with Vite
- Set up project structure and dependencies
- Create basic TypeScript interfaces for API data

### Phase 2: API Integration & Data Fetching
- Implement API service with Axios
- Create caching system for API responses
- Build leagues data composable

### Phase 3: Core Components
- Build LeagueCard component for individual league display
- Create LeaguesList component for data presentation
- Implement responsive grid layout

### Phase 4: Search & Filtering
- Add SearchBar component with real-time filtering
- Create SportFilter dropdown component
- Implement filter logic in composable

### Phase 5: Season Badge Feature
- Create SeasonBadge component
- Add click handlers to league cards
- Implement badge API integration with caching

### Phase 6: Responsive Design & Polish
- Ensure mobile responsiveness
- Add loading states and error handling
- Optimize performance and user experience

## Component Details

### LeagueCard.vue
- Display league name, sport, and alternate name
- Handle click events for badge fetching
- Responsive card design

### SearchBar.vue
- Real-time search input
- Emit search events to parent
- Clear search functionality

### SportFilter.vue
- Dropdown with unique sport types
- Dynamic options based on loaded data
- Clear filter option

### SeasonBadge.vue
- Modal or inline display for badge images
- Loading states while fetching
- Error handling for missing badges

## Data Models (TypeScript)

```typescript
interface League {
  idLeague: string;
  strLeague: string;
  strSport: string;
  strLeagueAlternate: string;
}

interface Season {
  idSeason: string;
  strSeason: string;
  strSeasonBadge: string;
}

interface ApiResponse<T> {
  leagues?: T[];
  seasons?: T[];
}
```

## Caching Strategy
- In-memory cache using Map or object storage
- Cache API responses by URL
- Implement cache expiry if needed
- Clear cache on page refresh

## Responsive Design Approach
- CSS Grid/Flexbox for layout
- Mobile-first media queries
- Minimum 3 columns on desktop, 1-2 on mobile
- Touch-friendly interaction targets

## Performance Considerations
- Lazy loading for large datasets
- Debounced search input
- Memoized computed properties
- Efficient re-rendering with proper key usage

## Testing Strategy (Optional)
- Unit tests for composables
- Component tests for user interactions
- API mocking for reliable tests

## Deployment Considerations
- Static build output from Vite
- Environment variables for API URLs
- CORS handling if needed

## Potential Enhancements
- Skeleton loading states
- Animation transitions
- Dark/light theme toggle
- Export functionality
- Favorites system
- Pagination for large datasets

### Priority Features (Must-Have)
1. ✅ League listing with required fields
2. ✅ Search functionality
3. ✅ Sport filter dropdown
4. ✅ Clickable leagues → season badges
5. ✅ API response caching
6. ✅ Basic responsive design

### Stretch Goals (If Time Allows)
- Loading states and error boundaries
- Unit tests for critical functions
- Animation transitions
- Enhanced mobile UX

### Testing Strategy
- Focus on critical composables (useApi, useLeagues)
- Test search/filter logic
- Mock API calls for reliable testing

