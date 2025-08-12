<template>
  <div class="custom-dropdown" ref="dropdownRef" v-click-outside="closeDropdown">
    <label v-if="label" class="dropdown-label" :for="dropdownId">{{ label }}</label>
    
    <div 
      class="dropdown-trigger"
      :class="{ 'is-open': isOpen, 'has-value': selectedValue }"
      @click="toggleDropdown"
      :aria-expanded="isOpen"
      :aria-haspopup="true"
      :id="dropdownId"
    >
      <span class="selected-text">{{ displayText }}</span>
      <div class="dropdown-icon" :class="{ 'rotated': isOpen }">
        <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
          <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
    </div>

    <Transition name="dropdown">
      <div v-if="isOpen" class="dropdown-menu" role="listbox">
        <div class="dropdown-search" v-if="searchable">
          <input
            v-model="searchQuery"
            type="text"
            class="search-input"
            placeholder="Search options..."
            @click.stop
          />
        </div>
        
        <div class="dropdown-options" :class="{ 'with-search': searchable }">
          <div 
            class="dropdown-option"
            :class="{ 'is-selected': option.value === selectedValue }"
            v-for="option in filteredOptions"
            :key="option.value"
            @click="selectOption(option)"
            role="option"
            :aria-selected="option.value === selectedValue"
          >
            <span class="option-text">{{ option.label }}</span>
            <span v-if="option.value === selectedValue" class="check-icon">✓</span>
          </div>
          
          <div v-if="filteredOptions.length === 0" class="no-options">
            No options found
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

interface DropdownOption {
  label: string
  value: string
}

interface Props {
  options: (DropdownOption | string)[]
  modelValue: string
  label?: string
  placeholder?: string
  searchable?: boolean
  disabled?: boolean
}

interface Emits {
  (e: 'update:modelValue', value: string): void
  (e: 'change', value: string): void
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'Select an option...',
  searchable: false,
  disabled: false
})

const emit = defineEmits<Emits>()

const isOpen = ref(false)
const searchQuery = ref('')
const dropdownRef = ref<HTMLElement>()
const dropdownId = `dropdown-${Math.random().toString(36).substr(2, 9)}`

// Convert options to normalized format
const normalizedOptions = computed(() => {
  return props.options.map(option => {
    if (typeof option === 'string') {
      return { label: option, value: option }
    }
    return option
  })
})

// Filter options based on search
const filteredOptions = computed(() => {
  if (!props.searchable || !searchQuery.value.trim()) {
    return normalizedOptions.value
  }
  
  const query = searchQuery.value.toLowerCase()
  return normalizedOptions.value.filter(option =>
    option.label.toLowerCase().includes(query) ||
    option.value.toLowerCase().includes(query)
  )
})

const selectedValue = computed(() => props.modelValue)

const displayText = computed(() => {
  if (selectedValue.value) {
    const option = normalizedOptions.value.find(opt => opt.value === selectedValue.value)
    return option?.label || selectedValue.value
  }
  return props.placeholder
})

const toggleDropdown = () => {
  if (props.disabled) return
  isOpen.value = !isOpen.value
  if (isOpen.value && props.searchable) {
    searchQuery.value = ''
  }
}

const closeDropdown = () => {
  isOpen.value = false
  searchQuery.value = ''
}

const selectOption = (option: DropdownOption) => {
  emit('update:modelValue', option.value)
  emit('change', option.value)
  closeDropdown()
}

// Click outside directive
interface ClickOutsideElement extends HTMLElement {
  clickOutsideEvent?: (event: Event) => void
}

const vClickOutside = {
  mounted(el: ClickOutsideElement, binding: any) {
    el.clickOutsideEvent = (event: Event) => {
      if (!(el === event.target || el.contains(event.target as Node))) {
        binding.value()
      }
    }
    document.addEventListener('click', el.clickOutsideEvent)
  },
  unmounted(el: ClickOutsideElement) {
    if (el.clickOutsideEvent) {
      document.removeEventListener('click', el.clickOutsideEvent)
    }
  }
}

// Handle keyboard navigation
const handleKeydown = (event: KeyboardEvent) => {
  if (props.disabled) return
  
  switch (event.key) {
    case 'Enter':
    case ' ':
      if (!isOpen.value) {
        event.preventDefault()
        toggleDropdown()
      }
      break
    case 'Escape':
      if (isOpen.value) {
        event.preventDefault()
        closeDropdown()
      }
      break
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.custom-dropdown {
  position: relative;
  width: 100%;
  min-width: 200px;
}

.dropdown-label {
  display: block;
  font-weight: 500;
  color: #495057;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
}

.dropdown-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  background: white;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  font-size: 0.95rem;
  min-height: 48px;
}

.dropdown-trigger:hover {
  border-color: #ced4da;
}

.dropdown-trigger.is-open {
  border-color: #007bff;
  box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
}

.dropdown-trigger.has-value {
  color: #495057;
}

.selected-text {
  flex: 1;
  text-align: left;
  color: inherit;
}

.dropdown-trigger:not(.has-value) .selected-text {
  color: #6c757d;
}

.dropdown-icon {
  margin-left: 0.5rem;
  color: #6c757d;
  transition: transform 0.2s ease;
  display: flex;
  align-items: center;
}

.dropdown-icon.rotated {
  transform: rotate(180deg);
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 1000;
  background: white;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  margin-top: 4px;
  overflow: hidden;
}

.dropdown-search {
  padding: 0.75rem;
  border-bottom: 1px solid #e9ecef;
}

.search-input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ced4da;
  border-radius: 4px;
  font-size: 0.9rem;
  outline: none;
}

.search-input:focus {
  border-color: #007bff;
  box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
}

.dropdown-options {
  max-height: 240px;
  overflow-y: auto;
}

.dropdown-options.with-search {
  max-height: 200px;
}

.dropdown-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  cursor: pointer;
  transition: background-color 0.15s ease;
  font-size: 0.95rem;
}

.dropdown-option:hover {
  background-color: #f8f9fa;
}

.dropdown-option.is-selected {
  background-color: #e7f3ff;
  color: #007bff;
}

.option-text {
  flex: 1;
}

.check-icon {
  color: #007bff;
  font-weight: bold;
  font-size: 1.1rem;
}

.no-options {
  padding: 1rem;
  text-align: center;
  color: #6c757d;
  font-style: italic;
}

/* Dropdown transition */
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.dropdown-enter-from {
  opacity: 0;
  transform: translateY(-8px) scale(0.95);
}

.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-4px) scale(0.98);
}

/* Scrollbar styling */
.dropdown-options::-webkit-scrollbar {
  width: 6px;
}

.dropdown-options::-webkit-scrollbar-track {
  background: #f1f1f1;
}

.dropdown-options::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

.dropdown-options::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}

@media (max-width: 768px) {
  .dropdown-trigger {
    padding: 0.6rem 0.8rem;
    min-height: 44px;
  }
  
  .dropdown-option {
    padding: 0.6rem 0.8rem;
  }
  
  .dropdown-options {
    max-height: 200px;
  }
}
</style>