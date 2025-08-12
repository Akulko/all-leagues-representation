import type { Meta, StoryObj } from '@storybook/vue3'
import LeagueCard from '../components/LeagueCard.vue'
import type { League } from '../types/api'

const sampleLeague: League = {
  idLeague: '4328',
  strLeague: 'English Premier League',
  strSport: 'Soccer',
  strLeagueAlternate: 'Premier League, EPL',
  strLeagueLocal: 'Premier League',
  intDivision: '1',
  strCurrentSeason: '2023-2024',
  intFormedYear: '1992',
  strWebsite: 'www.premierleague.com',
  strDescriptionEN: 'The Premier League is the top level of the English football league system.'
}

const basketballLeague: League = {
  idLeague: '4387',
  strLeague: 'NBA',
  strSport: 'Basketball',
  strLeagueAlternate: 'National Basketball Association',
  strCurrentSeason: '2023-2024',
  intFormedYear: '1946'
}

const errorLeague: League = {
  idLeague: 'error-league',
  strLeague: 'Error League',
  strSport: 'Test Sport',
  strLeagueAlternate: 'This league will show an error'
}

const meta: Meta<typeof LeagueCard> = {
  title: 'Components/LeagueCard',
  component: LeagueCard,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
# LeagueCard Component

The LeagueCard component displays information about a sports league in an interactive card format.

## Features
- Displays league name, sport, and alternate name
- Clickable card that opens a modal with season badge
- Smooth hover animations and transitions
- Responsive design for mobile and desktop
- Loading states and error handling
- Caching for badge API responses

## Usage
The component expects a League object with required fields like idLeague, strLeague, and strSport.
When clicked, it fetches and displays the league's season badge in a modal overlay.

## Props
- \`league\`: League object containing all league information
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    league: {
      description: 'League data object containing all league information',
      control: { type: 'object' }
    }
  }
}

export default meta
type Story = StoryObj<typeof LeagueCard>

/**
 * Default story showing a Premier League card
 */
export const Default: Story = {
  args: {
    league: sampleLeague
  }
}

/**
 * Basketball league example with NBA
 */
export const Basketball: Story = {
  args: {
    league: basketballLeague
  }
}

/**
 * League without alternate name
 */
export const NoAlternateName: Story = {
  args: {
    league: {
      ...sampleLeague,
      strLeagueAlternate: null
    }
  }
}

/**
 * Long league name to test text wrapping
 */
export const LongName: Story = {
  args: {
    league: {
      ...sampleLeague,
      strLeague: 'Super Long League Name That Should Wrap Properly On Different Screen Sizes',
      strLeagueAlternate: 'Also Known As This Very Long Alternate Name That Tests Layout'
    }
  }
}

/**
 * Error state when badge fails to load
 */
export const ErrorState: Story = {
  args: {
    league: errorLeague
  }
}

/**
 * Multiple cards in a grid layout
 */
export const MultipleCards: Story = {
  render: () => ({
    components: { LeagueCard },
    setup() {
      const leagues = [sampleLeague, basketballLeague, {
        idLeague: '4330',
        strLeague: 'Scottish Premier League',
        strSport: 'Soccer',
        strLeagueAlternate: 'Scottish Premiership'
      }]
      return { leagues }
    },
    template: `
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1rem; max-width: 1000px;">
        <LeagueCard v-for="league in leagues" :key="league.idLeague" :league="league" />
      </div>
    `
  })
}