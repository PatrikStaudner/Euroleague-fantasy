<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useFantasyStore } from '../stores/fantasy'
import BudgetBar from '../components/BudgetBar.vue'
import PlayerCard from '../components/PlayerCard.vue'

// Načítanie globálneho stavu zostavy z Pinia store
const store = useFantasyStore()

// Súčet PIR všetkých vybraných hráčov zaokrúhlený na 1 desatinné miesto
const totalPir = computed(() => {
  return store.myTeam.reduce((sum, p) => sum + p.pir, 0).toFixed(1)
})

// Súčet priemeru bodov (PPG) všetkých vybraných hráčov
const totalPpg = computed(() => {
  return store.myTeam.reduce((sum, p) => sum + p.ppg, 0).toFixed(1)
})
</script>

<template>
  <div class="page">
    <div class="header-row">
      <h1>Moja Fantasy zostava</h1>
      <!-- Tlačidlo na vymazanie sa zobrazí len ak je v zostave aspoň 1 hráč -->
      <button v-if="store.myTeam.length > 0" class="btn-clear" @click="store.clearTeam">
        Vymazať zostavu
      </button>
    </div>

    <!-- Znovupoužiteľný komponent pre vizualizáciu rozpočtu -->
    <BudgetBar :spent="store.spentBudget" :max="store.maxBudget" />

    <!-- Súhrnné štatistiky zostavy -->
    <div v-if="store.myTeam.length > 0" class="summary">
      <div>Hráči: <strong>{{ store.myTeam.length }} / {{ store.maxPlayers }}</strong></div>
      <div>Spolu PPG: <strong>{{ totalPpg }}</strong></div>
      <div>Spolu PIR: <strong>{{ totalPir }}</strong></div>
    </div>

    <!-- Podmienené vykreslenie: prázdny stav vs. karty vybraných hráčov -->
    <div v-if="store.myTeam.length === 0" class="empty">
      <p>Zatiaľ nemáš v zostave žiadnych hráčov.</p>
      <RouterLink to="/players" class="btn-go">Prejsť na výber hráčov</RouterLink>
    </div>

    <div v-else class="grid">
      <PlayerCard
        v-for="player in store.myTeam"
        :key="player.id"
        :player="player"
        :in-team="true"
        @remove="store.removePlayer"
      />
    </div>
  </div>
</template>

<style scoped>
.header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.btn-clear {
  background-color: #da3633;
  color: #ffffff;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
}

.summary {
  display: flex;
  gap: 24px;
  background-color: #161b22;
  border: 1px solid #30363d;
  border-radius: 10px;
  padding: 14px 20px;
  margin-bottom: 24px;
  color: #8b949e;
  flex-wrap: wrap;
}

.summary strong {
  color: #ff6b00;
}

.empty {
  text-align: center;
  background-color: #161b22;
  border: 1px solid #30363d;
  border-radius: 10px;
  padding: 40px 20px;
}

.empty p {
  color: #8b949e;
  margin-bottom: 16px;
}

.btn-go {
  display: inline-block;
  background-color: #ff6b00;
  color: #ffffff;
  padding: 10px 20px;
  border-radius: 6px;
  text-decoration: none;
  font-weight: bold;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 20px;
}
</style>