<template>
  <div class="search-container">
    <div class="search-input-wrapper">
      <input
        v-model="searchValue"
        type="text"
        class="search-input"
        placeholder="Search leagues by name or sport..."
        @input="handleSearch"
      >
      <button
        v-if="searchValue"
        @click="clearSearch"
        class="clear-button"
        type="button"
        aria-label="Clear search"
      >
        ✕
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

interface Props {
  modelValue: string
}

interface Emits {
  (e: 'update:modelValue', value: string): void
  (e: 'search', value: string): void
  (e: 'clear'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const searchValue = ref(props.modelValue)

watch(() => props.modelValue, (newValue) => {
  searchValue.value = newValue
})

const handleSearch = () => {
  emit('update:modelValue', searchValue.value)
  emit('search', searchValue.value)
}

const clearSearch = () => {
  searchValue.value = ''
  emit('update:modelValue', '')
  emit('clear')
}
</script>

<style scoped>
.search-container {
  width: 100%;
  max-width: 500px;
  margin: 0 auto 1.5rem;
}

.search-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.search-input {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid #e9ecef;
  border-radius: 25px;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s ease;
}

.search-input:focus {
  border-color: #007bff;
}

.search-input::placeholder {
  color: #6c757d;
}

.clear-button {
  position: absolute;
  right: 12px;
  background: none;
  border: none;
  cursor: pointer;
  color: #6c757d;
  font-size: 1.2rem;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: background-color 0.2s ease;
}

.clear-button:hover {
  background-color: #f8f9fa;
  color: #495057;
}

@media (max-width: 768px) {
  .search-input {
    padding: 0.6rem 1rem;
    font-size: 0.95rem;
  }
}
</style>