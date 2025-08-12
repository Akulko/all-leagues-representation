import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'
import SearchBar from '../components/SearchBar.vue'

const meta: Meta<typeof SearchBar> = {
  title: 'Components/SearchBar',
  component: SearchBar,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
# SearchBar Component

A search input component with clear functionality for filtering content.

## Features
- Real-time search input with v-model support
- Clear button that appears when there's text
- Emits search and clear events
- Responsive design with rounded styling
- Focus states and smooth transitions

## Usage
Use with v-model to bind to a reactive search query string.
Listen for 'search' and 'clear' events to handle search logic.

## Props
- \`modelValue\`: Current search value (v-model)

## Events
- \`update:modelValue\`: Emitted when input value changes
- \`search\`: Emitted on input (same as update:modelValue)
- \`clear\`: Emitted when clear button is clicked
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    modelValue: {
      control: 'text',
      description: 'Current search value'
    },
    'onUpdate:modelValue': { 
      action: 'update:modelValue',
      description: 'Emitted when search value changes'
    },
    onSearch: { 
      action: 'search',
      description: 'Emitted when user types in search'
    },
    onClear: { 
      action: 'clear',
      description: 'Emitted when clear button is clicked'
    }
  }
}

export default meta
type Story = StoryObj<typeof SearchBar>

/**
 * Default empty search bar
 */
export const Default: Story = {
  args: {
    modelValue: '',
    'onUpdate:modelValue': () => {},
    onSearch: () => {},
    onClear: () => {}
  }
}

/**
 * Search bar with initial value
 */
export const WithValue: Story = {
  args: {
    modelValue: 'Premier League',
    'onUpdate:modelValue': () => {},
    onSearch: () => {},
    onClear: () => {}
  }
}

/**
 * Interactive search bar with state
 */
export const Interactive: Story = {
  render: (args) => ({
    components: { SearchBar },
    setup() {
      const searchQuery = ref('')
      const searchHistory = ref<string[]>([])

      const handleSearch = (value: string) => {
        searchQuery.value = value
        console.log('Search:', value)
      }

      const handleClear = () => {
        if (searchQuery.value) {
          searchHistory.value.push(searchQuery.value)
        }
        searchQuery.value = ''
        console.log('Clear search')
      }

      return {
        searchQuery,
        searchHistory,
        handleSearch,
        handleClear
      }
    },
    template: `
      <div>
        <SearchBar 
          v-model="searchQuery"
          @search="handleSearch"
          @clear="handleClear"
        />
        <div style="margin-top: 1rem; color: #6c757d; font-size: 0.9rem;">
          <p>Current value: "{{ searchQuery }}"</p>
          <div v-if="searchHistory.length > 0" style="margin-top: 0.5rem;">
            <p>Search history:</p>
            <ul style="margin: 0; padding-left: 1.5rem;">
              <li v-for="(term, index) in searchHistory" :key="index">{{ term }}</li>
            </ul>
          </div>
        </div>
      </div>
    `
  })
}