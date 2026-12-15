<script setup>
import { RouterLink } from 'vue-router'
import { useFantasyStore } from '../stores/fantasy'

const store = useFantasyStore()
</script>

<template>
  <header class="navbar">
    <div class="logo">EuroLeague Fantasy</div>
    <nav class="links">
      <RouterLink to="/">Domov</RouterLink>
      <RouterLink to="/players">Hráči</RouterLink>
      <RouterLink to="/fantasy">Moja zostava</RouterLink>
    </nav>
    <div class="status">
      <span>Hráči: <strong>{{ store.myTeam.length }}/{{ store.maxPlayers }}</strong></span>
      <span>Rozpočet: <strong>{{ store.remainingBudget }}M</strong></span>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 32px;
  background-color: #161b22;
  border-bottom: 2px solid #ff6b00;
  flex-wrap: wrap;
  gap: 16px;
}

.logo {
  font-size: 20px;
  font-weight: bold;
  color: #ff6b00;
}

.links {
  display: flex;
  gap: 24px;
}

.links a {
  color: #e6edf3;
  text-decoration: none;
  font-weight: 500;
}

.links a.router-link-active {
  color: #ff6b00;
}

.status {
  display: flex;
  gap: 16px;
  font-size: 14px;
  color: #8b949e;
}

.status strong {
  color: #3fb950;
}
</style>