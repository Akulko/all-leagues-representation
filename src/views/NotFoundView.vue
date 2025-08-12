<template>
  <div class="not-found">
    <h2>404 - Page Not Found</h2>
    <p>The page you're looking for doesn't exist.</p>
    <RouterLink to="/">← Back to Home</RouterLink>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<style scoped>
.not-found {
  text-align: center;
  padding: 4rem 1rem;
}

h2 {
  margin-bottom: 1rem;
  color: #dc3545;
}

p {
  margin-bottom: 2rem;
  color: #6c757d;
}

a {
  color: #007bff;
  text-decoration: none;
  font-weight: 500;
}

a:hover {
  text-decoration: underline;
}
</style>