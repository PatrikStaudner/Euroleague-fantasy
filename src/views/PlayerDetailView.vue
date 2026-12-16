<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { players } from '../data/players'
import { useFantasyStore } from '../stores/fantasy'

// useRoute() nám umožní prečítať parameter :id z URL (napr. /player/3)
const route = useRoute()
const store = useFantasyStore()

// Nájde konkrétneho hráča v poli podľa ID z URL (Number prevedie text na číslo)
const player = computed(() => {
  return players.find((p) => p.id === Number(route.params.id))
})
</script>

<template>
  <div class="page">
    <RouterLink to="/players" class="back-link">← Späť na zoznam hráčov</RouterLink>

    <!-- Zobrazí detail len ak sa hráč s daným ID našiel -->
    <div v-if="player" class="detail-card">
      <div class="top">
        <span class="position">{{ player.position }}</span>
        <span class="price">{{ player.price }}M</span>
      </div>

      <h1>{{ player.name }}</h1>
      <p class="team">{{ player.team }}</p>

      <div class="stats-grid">
        <div class="stat-box"><strong>{{ player.ppg }}</strong><span>Body (PPG)</span></div>
        <div class="stat-box"><strong>{{ player.rpg }}</strong><span>Doskoky (RPG)</span></div>
        <div class="stat-box"><strong>{{ player.apg }}</strong><span>Asistencie (APG)</span></div>
        <div class="stat-box"><strong>{{ player.pir }}</strong><span>Index (PIR)</span></div>
      </div>

      <!-- Pridanie alebo odobranie hráča priamo z detailu cez Pinia store -->
      <button
        v-if="store.isInTeam(player.id)"
        class="btn btn-remove"
        @click="store.removePlayer(player.id)"
      >
        Odobrať zo zostavy
      </button>
      <button
        v-else
        class="btn btn-add"
        :disabled="player.price > store.remainingBudget || store.isFull"
        @click="store.addPlayer(player)"
      >
        {{ store.isFull ? 'Tím je plný' : player.price > store.remainingBudget ? 'Málo rozpočtu' : 'Pridať do zostavy' }}
      </button>
    </div>

    <p v-else>Hráč sa nenašiel.</p>
  </div>
</template>

<style scoped>
.back-link {
  display: inline-block;
  color: #8b949e;
  text-decoration: none;
  margin-bottom: 20px;
}

.back-link:hover {
  color: #ff6b00;
}

.detail-card {
  background-color: #161b22;
  border: 1px solid #30363d;
  border-radius: 12px;
  padding: 28px;
  max-width: 600px;
}

.top {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
}

.position {
  background-color: #21262d;
  color: #ff6b00;
  padding: 4px 12px;
  border-radius: 6px;
  font-weight: bold;
}

.price {
  font-size: 20px;
  font-weight: bold;
  color: #3fb950;
}

.team {
  color: #8b949e;
  font-size: 16px;
  margin-bottom: 24px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 24px;
}

.stat-box {
  background-color: #0d1117;
  padding: 16px;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-box strong {
  font-size: 22px;
  color: #e6edf3;
}

.stat-box span {
  font-size: 13px;
  color: #8b949e;
  margin-top: 4px;
}

.btn {
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
}

.btn-add {
  background-color: #ff6b00;
  color: #ffffff;
}

.btn-add:disabled {
  background-color: #30363d;
  color: #8b949e;
  cursor: not-allowed;
}

.btn-remove {
  background-color: #da3633;
  color: #ffffff;
}
</style>