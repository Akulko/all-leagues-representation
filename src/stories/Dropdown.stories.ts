import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'
import Dropdown from '../components/Dropdown.vue'

const sampleOptions = [
  'Soccer',
  'Basketball', 
  'American Football',
  'Baseball',
  'Ice Hockey',
  'Tennis',
  'Golf',
  'Cricket',
  'Rugby',
  'Motorsport',
  'Swimming',
  'Athletics',
  'Cycling',
  'Volleyball'
]

const objectOptions = [
  { label: 'Football (Soccer)', value: 'soccer' },
  { label: 'Basketball', value: 'basketball' },
  { label: 'American Football', value: 'american-football' },
  { label: 'Baseball', value: 'baseball' },
  { label: 'Ice Hockey', value: 'hockey' }
]

const meta: Meta<typeof Dropdown> = {
  title: 'Components/Dropdown', 
  component: Dropdown,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
# Dropdown Component

A fully customizable dropdown component with advanced features.

## Features
- Custom styling with smooth animations
- Search functionality for filtering options
- Keyboard navigation support
- Click outside to close
- Support for both string and object options
- Loading and disabled states
- Fully accessible with ARIA attributes
- Mobile-friendly touch interactions

## Usage
Pass options as either an array of strings or objects with label/value properties.
Use searchable prop to enable filtering functionality.

## Props
- \`options\`: Array of strings or objects with label/value
- \`modelValue\`: Currently selected value (v-model)
- \`label\`: Optional label for the dropdown
- \`placeholder\`: Placeholder text when no selection
- \`searchable\`: Enable search filtering
- \`disabled\`: Disable the dropdown

## Events
- \`update:modelValue\`: Emitted when selection changes
- \`change\`: Emitted when selection changes
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    options: {
      control: 'object',
      description: 'Array of options (strings or {label, value} objects)'
    },
    modelValue: {
      control: 'text',
      description: 'Currently selected value'
    },
    label: {
      control: 'text',
      description: 'Label for the dropdown'
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder when no selection'
    },
    searchable: {
      control: 'boolean',
      description: 'Enable search functionality'
    },
    disabled: {
      control: 'boolean',
      description: 'Disable the dropdown'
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
type Story = StoryObj<typeof Dropdown>

/**
 * Default dropdown with string options
 */
export const Default: Story = {
  args: {
    options: sampleOptions.slice(0, 5),
    modelValue: '',
    label: 'Select a Sport',
    placeholder: 'Choose an option...',
    searchable: false,
    disabled: false,
    'onUpdate:modelValue': () => {},
    onChange: () => {}
  }
}

/**
 * Dropdown with search functionality
 */
export const WithSearch: Story = {
  args: {
    options: sampleOptions,
    modelValue: '',
    label: 'Sports (Searchable)',
    placeholder: 'Search and select...',
    searchable: true,
    disabled: false,
    'onUpdate:modelValue': () => {},
    onChange: () => {}
  }
}

/**
 * Dropdown with object options
 */
export const ObjectOptions: Story = {
  args: {
    options: objectOptions,
    modelValue: '',
    label: 'Sports (Object Options)',
    placeholder: 'Select a sport...',
    searchable: false,
    disabled: false,
    'onUpdate:modelValue': () => {},
    onChange: () => {}
  }
}

/**
 * Dropdown with pre-selected value
 */
export const WithSelection: Story = {
  args: {
    options: sampleOptions.slice(0, 5),
    modelValue: 'Soccer',
    label: 'Selected Sport',
    placeholder: 'Choose...',
    searchable: false,
    disabled: false,
    'onUpdate:modelValue': () => {},
    onChange: () => {}
  }
}

/**
 * Disabled dropdown
 */
export const Disabled: Story = {
  args: {
    options: sampleOptions.slice(0, 5),
    modelValue: 'Soccer',
    label: 'Disabled Dropdown',
    placeholder: 'Cannot select...',
    searchable: false,
    disabled: true,
    'onUpdate:modelValue': () => {},
    onChange: () => {}
  }
}

/**
 * Without label
 */
export const NoLabel: Story = {
  args: {
    options: sampleOptions.slice(0, 5),
    modelValue: '',
    placeholder: 'Select an option...',
    searchable: true,
    disabled: false,
    'onUpdate:modelValue': () => {},
    onChange: () => {}
  }
}

/**
 * Large list with search
 */
export const LargeList: Story = {
  args: {
    options: [
      'Soccer', 'Basketball', 'American Football', 'Baseball', 'Ice Hockey',
      'Tennis', 'Golf', 'Cricket', 'Rugby', 'Motorsport', 'Swimming',
      'Athletics', 'Cycling', 'Volleyball', 'Boxing', 'Wrestling',
      'Badminton', 'Table Tennis', 'Squash', 'Handball', 'Water Polo',
      'Polo', 'Lacrosse', 'Field Hockey', 'Softball'
    ],
    modelValue: '',
    label: 'All Sports',
    placeholder: 'Search from many options...',
    searchable: true,
    disabled: false,
    'onUpdate:modelValue': () => {},
    onChange: () => {}
  }
}

/**
 * Interactive dropdown with state management
 */
export const Interactive: Story = {
  render: (_args: any) => ({
    components: { Dropdown },
    setup() {
      const selectedSport = ref('')
      const selectionHistory = ref<string[]>([])
      const isDisabled = ref(false)

      const handleChange = (value: string) => {
        if (selectedSport.value) {
          selectionHistory.value.push(selectedSport.value)
        }
        selectedSport.value = value
        console.log('Dropdown changed:', value)
      }

      const toggleDisabled = () => {
        isDisabled.value = !isDisabled.value
      }

      const clearSelection = () => {
        if (selectedSport.value) {
          selectionHistory.value.push(selectedSport.value)
        }
        selectedSport.value = ''
      }

      return {
        selectedSport,
        selectionHistory,
        isDisabled,
        handleChange,
        toggleDisabled,
        clearSelection,
        options: sampleOptions
      }
    },
    template: `
      <div>
        <Dropdown 
          :options="options"
          v-model="selectedSport"
          label="Interactive Dropdown"
          placeholder="Choose a sport..."
          searchable
          :disabled="isDisabled"
          @change="handleChange"
        />
        
        <div style="margin-top: 1rem; display: flex; gap: 0.5rem; flex-wrap: wrap;">
          <button 
            @click="toggleDisabled"
            style="padding: 0.5rem 1rem; border: 1px solid #ccc; border-radius: 4px; cursor: pointer;"
          >
            {{ isDisabled ? 'Enable' : 'Disable' }}
          </button>
          <button 
            @click="clearSelection"
            style="padding: 0.5rem 1rem; border: 1px solid #ccc; border-radius: 4px; cursor: pointer;"
          >
            Clear Selection
          </button>
        </div>
        
        <div style="margin-top: 1rem; color: #6c757d; font-size: 0.9rem;">
          <p><strong>Selected:</strong> "{{ selectedSport || 'None' }}"</p>
          <p><strong>Disabled:</strong> {{ isDisabled ? 'Yes' : 'No' }}</p>
          <div v-if="selectionHistory.length > 0" style="margin-top: 0.5rem;">
            <p><strong>History:</strong></p>
            <ul style="margin: 0; padding-left: 1.5rem;">
              <li v-for="(sport, index) in selectionHistory.slice(-5)" :key="index">
                {{ sport || 'None' }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    `
  })
}

/**
 * Multiple dropdowns side by side
 */
export const MultipleDropdowns: Story = {
  render: () => ({
    components: { Dropdown },
    setup() {
      const sport1 = ref('')
      const sport2 = ref('Basketball')
      
      return {
        sport1,
        sport2,
        options: sampleOptions.slice(0, 8)
      }
    },
    template: `
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; max-width: 600px;">
        <Dropdown 
          :options="options"
          v-model="sport1"
          label="Primary Sport"
          placeholder="Select primary..."
          searchable
        />
        <Dropdown 
          :options="options"
          v-model="sport2"
          label="Secondary Sport"
          placeholder="Select secondary..."
          searchable
        />
      </div>
      <div style="margin-top: 1rem; color: #6c757d; font-size: 0.9rem;">
        <p>Primary: "{{ sport1 || 'None' }}"</p>
        <p>Secondary: "{{ sport2 || 'None' }}"</p>
      </div>
    `
  })
}