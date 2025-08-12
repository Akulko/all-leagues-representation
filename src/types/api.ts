export interface League {
  idLeague: string
  strLeague: string
  strSport: string
  strLeagueAlternate: string | null
  strLeagueLocal?: string
  intDivision?: string
  strCurrentSeason?: string
  intFormedYear?: string
  strWebsite?: string
  strFacebook?: string
  strTwitter?: string
  strYoutube?: string
  strRSS?: string
  strDescriptionEN?: string
}

export interface Season {
  idSeason?: string
  strSeason: string
  strBadge: string | null
  strTrophy?: string
}

export interface LeaguesApiResponse {
  leagues: League[]
}

export interface SeasonsApiResponse {
  seasons: Season[]
}

export interface ApiError {
  message: string
  status?: number
}

export type ApiResponse<T> = {
  data: T | null
  error: ApiError | null
  loading: boolean
}

export interface CacheEntry<T> {
  data: T
  timestamp: number
  expiry: number
}