<template>
  <div class="leagues-container">
    <!-- Filters Section -->
    <div class="filters-section">
      <SearchBar 
        v-model="searchQuery"
        @search="setSearchQuery"
        @clear="clearSearch"
      />
      
      <div class="filters-row">
        <SportFilter 
          :sports="availableSports"
          v-model="selectedSport"
          @change="setSportFilter"
        />
        
        <div class="results-info">
          <span class="results-count">
            {{ filteredCount }} of {{ totalCount }} leagues
          </span>
          <button 
            v-if="hasActiveFilters"
            @click="clearAllFilters"
            class="clear-filters-btn"
          >
            Clear All Filters
          </button>
        </div>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="loading">
      <p>Loading sports leagues...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="error">
      <p>{{ error.message }}</p>
      <button @click="loadLeagues" class="retry-btn">
        Try Again
      </button>
    </div>

    <!-- Leagues Grid -->
    <div v-else-if="leagues.length > 0" class="leagues-grid">
      <LeagueCard
        v-for="league in leagues"
        :key="league.idLeague"
        :league="league"
      />
    </div>

    <!-- No Results -->
    <div v-else-if="!loading" class="no-results">
      <p>No leagues found matching your criteria.</p>
      <button 
        v-if="hasActiveFilters"
        @click="clearAllFilters"
        class="clear-filters-btn"
      >
        Clear Filters
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useLeagues } from '@/composables/useLeagues'
import LeagueCard from './LeagueCard.vue'
import SearchBar from './SearchBar.vue'
import SportFilter from './SportFilter.vue'

const {
  leagues,
  allLeagues,
  loading,
  error,
  searchQuery,
  selectedSport,
  availableSports,
  loadLeagues,
  setSearchQuery,
  clearSearch,
  setSportFilter,
  clearAllFilters
} = useLeagues()

const totalCount = computed(() => allLeagues.value.length)
const filteredCount = computed(() => leagues.value.length)

const hasActiveFilters = computed(() => 
  searchQuery.value.trim() !== '' || selectedSport.value !== ''
)
</script>

<style scoped>
.leagues-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.filters-section {
  margin-bottom: 2rem;
}

.filters-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1rem;
  flex-wrap: wrap;
}

.results-info {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.results-count {
  color: #6c757d;
  font-size: 0.9rem;
  white-space: nowrap;
}

.clear-filters-btn,
.retry-btn {
  background: #dc3545;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.85rem;
  transition: background-color 0.2s ease;
}

.clear-filters-btn:hover,
.retry-btn:hover {
  background: #c82333;
}

.loading,
.error,
.no-results {
  text-align: center;
  padding: 3rem 1rem;
}

.error {
  color: #dc3545;
}

.error .retry-btn {
  margin-top: 1rem;
  background: #007bff;
}

.error .retry-btn:hover {
  background: #0056b3;
}

.no-results {
  color: #6c757d;
}

.no-results .clear-filters-btn {
  margin-top: 1rem;
}

.leagues-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

@media (max-width: 768px) {
  .filters-row {
    flex-direction: column;
    align-items: stretch;
  }
  
  .results-info {
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
  }
  
  .leagues-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .filters-section {
    margin-bottom: 1.5rem;
  }
}

@media (max-width: 480px) {
  .leagues-container {
    padding: 0 0.5rem;
  }
  
  .results-info {
    text-align: center;
  }
  
  .results-count {
    font-size: 0.85rem;
  }
}
</style>