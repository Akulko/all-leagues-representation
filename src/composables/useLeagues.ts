import { ref, computed, onMounted, type Ref } from 'vue'
import type { League, ApiError } from '@/types/api'
import { useApi } from './useApi'

export const useLeagues = () => {
  const { getAllLeagues } = useApi()
  
  const leagues: Ref<League[]> = ref([])
  const loading = ref(true)
  const error: Ref<ApiError | null> = ref(null)
  const searchQuery = ref('')
  const selectedSport = ref('')

  const availableSports = computed(() => [...new Set(leagues.value.map(league => league.strSport))].filter(Boolean).sort())

  const filteredLeagues = computed(() => {
    let filtered = leagues.value
    if (searchQuery.value.trim()) {
      const query = searchQuery.value.toLowerCase()
      filtered = filtered.filter(league => 
        league.strLeague.toLowerCase().includes(query) ||
        league.strLeagueAlternate?.toLowerCase().includes(query) ||
        league.strSport.toLowerCase().includes(query)
      )
    }
    if (selectedSport.value) filtered = filtered.filter(league => league.strSport === selectedSport.value)
    return filtered
  })

  const loadLeagues = async () => {
    try {
      loading.value = true
      error.value = null
      const response = await getAllLeagues()
      if (response.error) error.value = response.error
      else if (response.data?.leagues) leagues.value = response.data.leagues
    } catch (err: any) {
      error.value = { message: err.message || 'Failed to load leagues' }
    } finally {
      loading.value = false
    }
  }

  const setSearchQuery = (query: string) => { searchQuery.value = query }
  const clearSearch = () => { searchQuery.value = '' }
  const setSportFilter = (sport: string) => { selectedSport.value = sport }
  const clearSportFilter = () => { selectedSport.value = '' }
  const clearAllFilters = () => { clearSearch(); clearSportFilter() }

  onMounted(loadLeagues)

  return {
    leagues: filteredLeagues,
    allLeagues: leagues,
    loading,
    error,
    searchQuery,
    selectedSport,
    availableSports,
    loadLeagues,
    setSearchQuery,
    clearSearch,
    setSportFilter,
    clearSportFilter,
    clearAllFilters
  }
}