  import { ref, type Ref } from 'vue'
import axios, { type AxiosResponse } from 'axios'
import type { LeaguesApiResponse, SeasonsApiResponse, ApiError, ApiResponse } from '@/types/api'
import { apiCache } from '@/utils/cache'

const API_BASE = 'https://www.thesportsdb.com/api/v1/json/3'

class ApiService {
  private async makeRequest<T>(url: string, cacheKey: string): Promise<ApiResponse<T>> {
    const response: Ref<ApiResponse<T>> = ref({ data: null, error: null, loading: true })

    try {
      const cachedData = apiCache.get<T>(cacheKey)
      if (cachedData) return { data: cachedData, error: null, loading: false }

      const axiosResponse: AxiosResponse<T> = await axios.get(url, {
        timeout: 10000,
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' }
      })

      const data = axiosResponse.data
      apiCache.set(cacheKey, data)
      response.value = { data, error: null, loading: false }
    } catch (error: any) {
      const apiError: ApiError = {
        message: error.response?.data?.message || error.message || 'An error occurred',
        status: error.response?.status
      }
      response.value = { data: null, error: apiError, loading: false }
    }

    return response.value
  }

  async getAllLeagues(): Promise<ApiResponse<LeaguesApiResponse>> {
    return this.makeRequest<LeaguesApiResponse>(`${API_BASE}/all_leagues.php`, 'all_leagues')
  }

  async getSeasonBadge(leagueId: string): Promise<ApiResponse<SeasonsApiResponse>> {
    return this.makeRequest<SeasonsApiResponse>(`${API_BASE}/search_all_seasons.php?badge=1&id=${leagueId}`, `season_badge_${leagueId}`)
  }
}

export const apiService = new ApiService()

export const useApi = () => ({
  getAllLeagues: () => apiService.getAllLeagues(),
  getSeasonBadge: (leagueId: string) => apiService.getSeasonBadge(leagueId)
})