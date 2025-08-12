<template>
  <div class="sport-filter">
    <Dropdown
      :options="dropdownOptions"
      :model-value="selectedValue"
      label="Filter by Sport:"
      placeholder="All Sports"
      searchable
      @update:model-value="handleChange"
      @change="handleChange"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import Dropdown from './Dropdown.vue'

interface Props {
  sports: string[]
  modelValue: string
}

interface Emits {
  (e: 'update:modelValue', value: string): void
  (e: 'change', value: string): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const selectedValue = ref(props.modelValue)

// Create dropdown options with "All Sports" as empty value
const dropdownOptions = computed(() => [
  { label: 'All Sports', value: '' },
  ...props.sports.map(sport => ({ label: sport, value: sport }))
])

watch(() => props.modelValue, (newValue) => {
  selectedValue.value = newValue
})

const handleChange = (value: string) => {
  selectedValue.value = value
  emit('update:modelValue', value)
  emit('change', value)
}
</script>

<style scoped>
.sport-filter {
  max-width: 280px;
}

@media (max-width: 768px) {
  .sport-filter {
    max-width: none;
    width: 100%;
  }
}
</style>