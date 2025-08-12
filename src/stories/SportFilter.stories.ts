import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'
import SportFilter from '../components/SportFilter.vue'

const sampleSports = [
  'Soccer',
  'Basketball', 
  'American Football',
  'Baseball',
  'Ice Hockey',
  'Tennis',
  'Golf',
  'Cricket',
  'Rugby',
  'Motorsport'
]

const meta: Meta<typeof SportFilter> = {
  title: 'Components/SportFilter',
  component: SportFilter,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
# SportFilter Component

A dropdown select component for filtering content by sport type.

## Features
- Dropdown select with "All Sports" default option
- Custom styling with arrow indicator
- v-model support for reactive binding
- Responsive design
- Change event emission

## Usage
Pass an array of sport names and bind to a reactive value.
Listen for 'change' events to handle filter updates.

## Props
- \`sports\`: Array of sport names to display as options
- \`modelValue\`: Currently selected sport (v-model)

## Events
- \`update:modelValue\`: Emitted when selection changes
- \`change\`: Emitted when selection changes (same as update:modelValue)
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    sports: {
      control: 'object',
      description: 'Array of sport names'
    },
    modelValue: {
      control: 'select',
      options: ['', ...sampleSports],
      description: 'Currently selected sport'
    },
    'onUpdate:modelValue': { 
      action: 'update:modelValue',
      description: 'Emitted when selection changes'
    },
    onChange: { 
      action: 'change',
      description: 'Emitted when selection changes'
    }
  }
}

export default meta
type Story = StoryObj<typeof SportFilter>

/**
 * Default filter with no selection
 */
export const Default: Story = {
  args: {
    sports: sampleSports,
    modelValue: '',
    'onUpdate:modelValue': () => {},
    onChange: () => {}
  }
}

/**
 * Filter with Soccer pre-selected
 */
export const WithSelection: Story = {
  args: {
    sports: sampleSports,
    modelValue: 'Soccer',
    'onUpdate:modelValue': () => {},
    onChange: () => {}
  }
}

/**
 * Filter with limited sports options
 */
export const LimitedOptions: Story = {
  args: {
    sports: ['Soccer', 'Basketball', 'Tennis'],
    modelValue: '',
    'onUpdate:modelValue': () => {},
    onChange: () => {}
  }
}

/**
 * Empty sports list
 */
export const EmptyOptions: Story = {
  args: {
    sports: [],
    modelValue: '',
    'onUpdate:modelValue': () => {},
    onChange: () => {}
  }
}

/**
 * Interactive filter with state tracking
 */
export const Interactive: Story = {
  render: (args) => ({
    components: { SportFilter },
    setup() {
      const selectedSport = ref('')
      const selectionHistory = ref<string[]>([])

      const handleChange = (value: string) => {
        if (selectedSport.value) {
          selectionHistory.value.push(selectedSport.value)
        }
        selectedSport.value = value
        console.log('Sport changed:', value)
      }

      return {
        selectedSport,
        selectionHistory,
        handleChange,
        sports: sampleSports
      }
    },
    template: `
      <div>
        <SportFilter 
          :sports="sports"
          v-model="selectedSport"
          @change="handleChange"
        />
        <div style="margin-top: 1rem; color: #6c757d; font-size: 0.9rem;">
          <p>Selected sport: "{{ selectedSport || 'All Sports' }}"</p>
          <div v-if="selectionHistory.length > 0" style="margin-top: 0.5rem;">
            <p>Selection history:</p>
            <ul style="margin: 0; padding-left: 1.5rem;">
              <li v-for="(sport, index) in selectionHistory" :key="index">
                {{ sport || 'All Sports' }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    `
  })
}

/**
 * Multiple filters side by side
 */
export const MultipleFIlters: Story = {
  render: () => ({
    components: { SportFilter },
    setup() {
      const primarySport = ref('')
      const secondarySport = ref('Soccer')
      
      return {
        primarySport,
        secondarySport,
        sports: sampleSports
      }
    },
    template: `
      <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
        <SportFilter 
          :sports="sports"
          v-model="primarySport"
          @change="(v) => console.log('primary-change', v)"
        />
        <SportFilter 
          :sports="sports"
          v-model="secondarySport"
          @change="(v) => console.log('secondary-change', v)"
        />
      </div>
      <div style="margin-top: 1rem; color: #6c757d; font-size: 0.9rem;">
        <p>Primary: "{{ primarySport || 'All Sports' }}"</p>
        <p>Secondary: "{{ secondarySport || 'All Sports' }}"</p>
      </div>
    `
  })
}