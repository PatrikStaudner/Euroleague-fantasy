<script setup>
import { RouterLink } from 'vue-router'
import { useFantasyStore } from '../stores/fantasy'
import { matches } from '../data/matches'
import MatchCard from '../components/MatchCard.vue'

// Napojenie na Pinia store, aby sme na tlačidle videli aktuálny počet hráčov v tíme
const store = useFantasyStore()
</script>

<template>
  <div class="page">
    <section class="hero">
      <h1>EuroLeague Fantasy Builder</h1>
      <p>
        Poskladaj si vlastnú základnú päťku z hviezd EuroLeague. Máš rozpočet
        <strong>100M</strong> a priestor pre <strong>5 hráčov</strong>.
      </p>
      <div class="hero-actions">
        <!-- RouterLink prepína podstránky bez reloadu celej stránky (SPA) -->
        <RouterLink to="/players" class="btn-primary">Vybrať hráčov</RouterLink>
        <RouterLink to="/fantasy" class="btn-secondary">
          Moja zostava ({{ store.myTeam.length }}/{{ store.maxPlayers }})
        </RouterLink>
      </div>
    </section>

    <section class="matches-section">
      <h2>Zápasy aktuálneho kola</h2>
      <div class="matches-grid">
        <!-- Vykreslenie kariet zápasov cez v-for -->
        <MatchCard v-for="match in matches" :key="match.id" :match="match" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  background-color: #161b22;
  border: 1px solid #30363d;
  border-radius: 12px;
  padding: 32px;
  margin-bottom: 32px;
}

.hero p {
  color: #8b949e;
  margin: 12px 0 24px;
  max-width: 600px;
  line-height: 1.5;
}

.hero strong {
  color: #e6edf3;
}

.hero-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.btn-primary,
.btn-secondary {
  padding: 10px 20px;
  border-radius: 6px;
  text-decoration: none;
  font-weight: bold;
  font-size: 14px;
}

.btn-primary {
  background-color: #ff6b00;
  color: #ffffff;
}

.btn-secondary {
  background-color: #21262d;
  color: #e6edf3;
  border: 1px solid #30363d;
}

.matches-section h2 {
  margin-bottom: 16px;
  font-size: 20px;
  color: #e6edf3;
}

.matches-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}
</style>