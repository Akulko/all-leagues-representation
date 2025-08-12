import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'
import BadgeModal from '../components/BadgeModal.vue'

const meta: Meta<typeof BadgeModal> = {
  title: 'Components/BadgeModal',
  component: BadgeModal,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
# BadgeModal Component

A modal component for displaying league season badges with loading and error states.

## Features
- Full-screen modal overlay with backdrop blur
- Loading state with spinner animation
- Error state with retry functionality
- Image display with proper scaling and shadows
- Smooth entrance and exit animations
- Click outside to close
- Teleported to body element for proper z-index

## Usage
Control visibility with the 'show' prop and handle close/retry events.
Provide badge URL and league information for display.

## Props
- \`show\`: Boolean to control modal visibility
- \`leagueName\`: Name of the league for the title
- \`badgeUrl\`: URL of the badge image to display
- \`seasonInfo\`: Season information text
- \`loading\`: Boolean for loading state
- \`error\`: Error message string

## Events
- \`close\`: Emitted when modal should be closed
- \`retry\`: Emitted when user clicks retry button
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    show: {
      control: 'boolean',
      description: 'Controls modal visibility'
    },
    leagueName: {
      control: 'text',
      description: 'League name for modal title'
    },
    badgeUrl: {
      control: 'text',
      description: 'URL of the badge image'
    },
    seasonInfo: {
      control: 'text',
      description: 'Season information text'
    },
    loading: {
      control: 'boolean',
      description: 'Shows loading state'
    },
    error: {
      control: 'text',
      description: 'Error message to display'
    },
    onClose: { 
      action: 'close',
      description: 'Emitted when modal closes'
    },
    onRetry: { 
      action: 'retry',
      description: 'Emitted when retry is clicked'
    }
  }
}

export default meta
type Story = StoryObj<typeof BadgeModal>

/**
 * Modal with successful badge display
 */
export const WithBadge: Story = {
  render: () => ({
    components: { BadgeModal },
    setup() {
      const showModal = ref(false)
      const closeModal = () => { showModal.value = false }
      const openModal = () => { showModal.value = true }
      
      return { showModal, closeModal, openModal }
    },
    template: `
      <div>
        <button 
          @click="openModal"
          style="background: #007bff; color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 6px; cursor: pointer;"
        >
          Show Badge Modal
        </button>
        
        <BadgeModal
          :show="showModal"
          league-name="English Premier League"
          badge-url="https://www.thesportsdb.com/images/media/league/badgearchive/ca9l9q1719578565.png"
          season-info="2023-2024"
          :loading="false"
          :error="null"
          @close="closeModal"
          @retry="() => {}"
        />
      </div>
    `
  })
}

/**
 * Modal in loading state
 */
export const Loading: Story = {
  render: () => ({
    components: { BadgeModal },
    setup() {
      const showModal = ref(false)
      const closeModal = () => { showModal.value = false }
      const openModal = () => { showModal.value = true }
      
      return { showModal, closeModal, openModal }
    },
    template: `
      <div>
        <button 
          @click="openModal"
          style="background: #007bff; color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 6px; cursor: pointer;"
        >
          Show Loading Modal
        </button>
        
        <BadgeModal
          :show="showModal"
          league-name="NBA"
          :badge-url="null"
          season-info=""
          :loading="true"
          :error="null"
          @close="closeModal"
          @retry="() => {}"
        />
      </div>
    `
  })
}

/**
 * Modal with error state
 */
export const Error: Story = {
  render: () => ({
    components: { BadgeModal },
    setup() {
      const showModal = ref(false)
      const closeModal = () => { showModal.value = false }
      const openModal = () => { showModal.value = true }
      const retryAction = () => { console.log('Retry clicked') }
      
      return { showModal, closeModal, openModal, retryAction }
    },
    template: `
      <div>
        <button 
          @click="openModal"
          style="background: #dc3545; color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 6px; cursor: pointer;"
        >
          Show Error Modal
        </button>
        
        <BadgeModal
          :show="showModal"
          league-name="Fictional League"
          :badge-url="null"
          season-info=""
          :loading="false"
          error="Badge not available for this league"
          @close="closeModal"
          @retry="retryAction"
        />
      </div>
    `
  })
}

/**
 * Hidden modal (for reference)
 */
export const Hidden: Story = {
  render: () => ({
    components: { BadgeModal },
    setup() {
      const showModal = ref(false)
      const closeModal = () => { showModal.value = false }
      const openModal = () => { showModal.value = true }
      
      return { showModal, closeModal, openModal }
    },
    template: `
      <div>
        <button 
          @click="openModal"
          style="background: #6c757d; color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 6px; cursor: pointer;"
        >
          Show Hidden Modal Demo
        </button>
        
        <BadgeModal
          :show="showModal"
          league-name="English Premier League"
          badge-url="https://www.thesportsdb.com/images/media/league/badgearchive/ca9l9q1719578565.png"
          season-info="2023-2024"
          :loading="false"
          :error="null"
          @close="closeModal"
          @retry="() => {}"
        />
        
        <p style="margin-top: 1rem; color: #6c757d; font-size: 0.9rem;">
          Modal state: {{ showModal ? 'Visible' : 'Hidden' }}
        </p>
      </div>
    `
  })
}

/**
 * Interactive modal with state management
 */
export const Interactive: Story = {
  render: (args) => ({
    components: { BadgeModal },
    setup() {
      const isVisible = ref(false)
      const isLoading = ref(false)
      const currentError = ref<string | null>(null)
      const badgeUrl = ref<string | null>(null)

      const showModal = () => {
        isVisible.value = true
        simulateBadgeLoad()
      }

      const closeModal = () => {
        isVisible.value = false
        console.log('Modal closed')
      }

      const retryLoad = () => {
        currentError.value = null
        simulateBadgeLoad()
        console.log('Retrying badge load')
      }

      const simulateBadgeLoad = async () => {
        isLoading.value = true
        badgeUrl.value = null
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000))
        
        // Random success/failure
        if (Math.random() > 0.3) {
          badgeUrl.value = 'https://www.thesportsdb.com/images/media/league/badgearchive/ca9l9q1719578565.png'
          isLoading.value = false
        } else {
          currentError.value = 'Failed to load badge'
          isLoading.value = false
        }
      }

      return {
        isVisible,
        isLoading,
        currentError,
        badgeUrl,
        showModal,
        closeModal,
        retryLoad
      }
    },
    template: `
      <div>
        <button 
          @click="showModal"
          style="background: #007bff; color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 6px; cursor: pointer; font-size: 1rem;"
        >
          Open Badge Modal
        </button>
        
        <BadgeModal
          :show="isVisible"
          league-name="Interactive League"
          :badge-url="badgeUrl"
          season-info="2023-2024"
          :loading="isLoading"
          :error="currentError"
          @close="closeModal"
          @retry="retryLoad"
        />
        
        <div style="margin-top: 1rem; color: #6c757d; font-size: 0.9rem;">
          <p>Modal state: {{ isVisible ? 'Open' : 'Closed' }}</p>
          <p>Loading: {{ isLoading ? 'Yes' : 'No' }}</p>
          <p>Error: {{ currentError || 'None' }}</p>
          <p>Badge: {{ badgeUrl ? 'Loaded' : 'Not loaded' }}</p>
        </div>
      </div>
    `
  })
}

/**
 * Modal with very long league name
 */
export const LongLeagueName: Story = {
  render: () => ({
    components: { BadgeModal },
    setup() {
      const showModal = ref(false)
      const closeModal = () => { showModal.value = false }
      const openModal = () => { showModal.value = true }
      
      return { showModal, closeModal, openModal }
    },
    template: `
      <div>
        <button 
          @click="openModal"
          style="background: #17a2b8; color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 6px; cursor: pointer;"
        >
          Show Long Name Modal
        </button>
        
        <BadgeModal
          :show="showModal"
          league-name="Super Long League Name That Should Handle Text Wrapping Gracefully In Modal Header"
          badge-url="https://www.thesportsdb.com/images/media/league/badgearchive/ca9l9q1719578565.png"
          season-info="2023-2024"
          :loading="false"
          :error="null"
          @close="closeModal"
          @retry="() => {}"
        />
      </div>
    `
  })
}