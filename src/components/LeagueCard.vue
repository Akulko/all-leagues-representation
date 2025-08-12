<template>
  <article class="league-card" @click="handleClick">
    <div class="league-header">
      <h3 class="league-name">{{ league.strLeague }}</h3>
      <span class="sport-badge" :class="getSportBadgeClass(league.strSport)">{{ league.strSport }}</span>
    </div>
    
    <div class="league-details">
      <p v-if="league.strLeagueAlternate" class="alternate-name">
        <span class="label">Also known as:</span>
        {{ league.strLeagueAlternate }}
      </p>
    </div>

    <div class="click-hint">
      <span class="hint-text">Click to view season badge</span>
    </div>

    <BadgeModal
      :show="showModal"
      :league-name="league.strLeague"
      :badge-url="seasonBadge"
      :season-info="seasonInfo"
      :loading="loading"
      :error="badgeError"
      @close="closeModal"
      @retry="retryBadgeFetch"
    />
  </article>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { League } from '@/types/api'
import { useApi } from '@/composables/useApi'
import BadgeModal from './BadgeModal.vue'

interface Props {
  league: League
}

const props = defineProps<Props>()

const { getSeasonBadge } = useApi()

const showModal = ref(false)
const seasonBadge = ref<string | null>(null)
const seasonInfo = ref<string>('')
const loading = ref(false)
const badgeError = ref<string | null>(null)

const handleClick = async () => {
  showModal.value = true
  if (seasonBadge.value) return
  await fetchBadge()
}

const fetchBadge = async () => {
  try {
    loading.value = true
    badgeError.value = null
    const response = await getSeasonBadge(props.league.idLeague)
    
    if (response.error) {
      badgeError.value = response.error.message || 'Failed to load badge'
      return
    }

    const seasons = response.data?.seasons || []
    const seasonWithBadge = seasons.find(season => season.strBadge && season.strBadge.trim() !== '')
    
    if (seasonWithBadge?.strBadge) {
      seasonBadge.value = seasonWithBadge.strBadge
      seasonInfo.value = seasonWithBadge.strSeason || 'Unknown season'
    } else {
      badgeError.value = 'No season badge available for this league'
    }
  } catch (error: any) {
    badgeError.value = error.message || 'Failed to load badge'
  } finally {
    loading.value = false
  }
}

const closeModal = () => { showModal.value = false }
const retryBadgeFetch = async () => { await fetchBadge() }

const getSportBadgeClass = (sport: string) => {
  const sportColors = {
    'Soccer': 'sport-soccer',
    'Basketball': 'sport-basketball', 
    'American Football': 'sport-football',
    'Baseball': 'sport-baseball',
    'Ice Hockey': 'sport-hockey',
    'Tennis': 'sport-tennis',
    'Golf': 'sport-golf',
    'Cricket': 'sport-cricket',
    'Rugby': 'sport-rugby',
    'Motorsport': 'sport-motorsport',
    'Swimming': 'sport-swimming',
    'Athletics': 'sport-athletics',
    'Cycling': 'sport-cycling',
    'Volleyball': 'sport-volleyball'
  }
  return sportColors[sport as keyof typeof sportColors] || 'sport-default'
}
</script>

<style scoped>
.league-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  padding: 1.5rem;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid #e9ecef;
  position: relative;
  overflow: hidden;
  min-height: 180px;
  display: flex;
  flex-direction: column;
}

.league-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
  transition: left 0.5s ease;
}

.league-card:hover::before {
  left: 100%;
}

.league-card:hover {
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  transform: translateY(-4px) scale(1.02);
  border-color: #007bff;
}

.league-card:active {
  transform: translateY(-2px) scale(1.01);
}

.league-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
  gap: 1rem;
}

.league-name {
  font-size: 1.25rem;
  font-weight: 600;
  color: #2c3e50;
  margin: 0;
  flex: 1;
  line-height: 1.3;
}

.sport-badge {
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 16px;
  font-size: 0.85rem;
  font-weight: 500;
  white-space: nowrap;
  flex-shrink: 0;
  transition: transform 0.2s ease;
}

.league-card:hover .sport-badge {
  transform: scale(1.05);
}

/* Sport-specific colors */
.sport-soccer {
  background: linear-gradient(135deg, #28a745, #20c997);
  box-shadow: 0 2px 4px rgba(40, 167, 69, 0.3);
}

.sport-basketball {
  background: linear-gradient(135deg, #fd7e14, #e83e8c);
  box-shadow: 0 2px 4px rgba(253, 126, 20, 0.3);
}

.sport-football {
  background: linear-gradient(135deg, #6f42c1, #e83e8c);
  box-shadow: 0 2px 4px rgba(111, 66, 193, 0.3);
}

.sport-baseball {
  background: linear-gradient(135deg, #dc3545, #fd7e14);
  box-shadow: 0 2px 4px rgba(220, 53, 69, 0.3);
}

.sport-hockey {
  background: linear-gradient(135deg, #17a2b8, #6f42c1);
  box-shadow: 0 2px 4px rgba(23, 162, 184, 0.3);
}

.sport-tennis {
  background: linear-gradient(135deg, #ffc107, #28a745);
  box-shadow: 0 2px 4px rgba(255, 193, 7, 0.3);
}

.sport-golf {
  background: linear-gradient(135deg, #28a745, #20c997);
  box-shadow: 0 2px 4px rgba(40, 167, 69, 0.3);
}

.sport-cricket {
  background: linear-gradient(135deg, #6c757d, #28a745);
  box-shadow: 0 2px 4px rgba(108, 117, 125, 0.3);
}

.sport-rugby {
  background: linear-gradient(135deg, #6f42c1, #dc3545);
  box-shadow: 0 2px 4px rgba(111, 66, 193, 0.3);
}

.sport-motorsport {
  background: linear-gradient(135deg, #343a40, #dc3545);
  box-shadow: 0 2px 4px rgba(52, 58, 64, 0.3);
}

.sport-swimming {
  background: linear-gradient(135deg, #17a2b8, #20c997);
  box-shadow: 0 2px 4px rgba(23, 162, 184, 0.3);
}

.sport-athletics {
  background: linear-gradient(135deg, #fd7e14, #ffc107);
  box-shadow: 0 2px 4px rgba(253, 126, 20, 0.3);
}

.sport-cycling {
  background: linear-gradient(135deg, #28a745, #17a2b8);
  box-shadow: 0 2px 4px rgba(40, 167, 69, 0.3);
}

.sport-volleyball {
  background: linear-gradient(135deg, #e83e8c, #fd7e14);
  box-shadow: 0 2px 4px rgba(232, 62, 140, 0.3);
}

.sport-default {
  background: linear-gradient(135deg, #007bff, #0056b3);
  box-shadow: 0 2px 4px rgba(0, 123, 255, 0.3);
}

.league-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.alternate-name {
  color: #6c757d;
  font-size: 0.9rem;
  margin: 0;
}

.label {
  font-weight: 500;
  color: #495057;
}

.click-hint {
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px solid #e9ecef;
  text-align: center;
}

.hint-text {
  color: #6c757d;
  font-size: 0.85rem;
  opacity: 0.8;
  transition: all 0.2s ease;
}

.league-card:hover .hint-text {
  color: #007bff;
  opacity: 1;
  transform: translateY(-1px);
}

@media (max-width: 768px) {
  .league-card {
    padding: 1rem;
    min-height: 160px;
  }
  
  .league-header {
    flex-direction: column;
    align-items: stretch;
    gap: 0.75rem;
  }
  
  .sport-badge {
    align-self: flex-start;
    margin-top: 0.5rem;
  }

  .league-name {
    font-size: 1.1rem;
  }
}
</style>