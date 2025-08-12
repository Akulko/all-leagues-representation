<template>
  <div class="home">
    <h2>Sports Leagues Dashboard</h2>
    <LeaguesList />
  </div>
</template>

<script setup lang="ts">
import LeaguesList from '@/components/LeaguesList.vue'
</script>

<style scoped>
.home {
  padding: 1rem 0;
}

h2 {
  text-align: center;
  margin-bottom: 2rem;
  color: #495057;
}</style>