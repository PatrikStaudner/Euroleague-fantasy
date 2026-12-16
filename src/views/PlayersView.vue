<script setup>
import { ref, computed } from 'vue'
import { players } from '../data/players'
import { useFantasyStore } from '../stores/fantasy'
import PlayerCard from '../components/PlayerCard.vue'
import PlayerFilter from '../components/PlayerFilter.vue'

const store = useFantasyStore()

// Reaktívne premenné pre vyhľadávanie a roletky filtra
const search = ref('')
const selectedPosition = ref('')
const selectedTeam = ref('')

// Vytvorí zoradený zoznam unikátnych tímov (Set odstráni duplicity)
const teams = computed(() => {
  return [...new Set(players.map((p) => p.team))].sort()
})

// Automaticky prefiltruje hráčov podľa všetkých troch podmienok naraz
const filteredPlayers = computed(() => {
  return players.filter((player) => {
    const matchesSearch = player.name.toLowerCase().includes(search.value.toLowerCase())
    const matchesPosition = !selectedPosition.value || player.position === selectedPosition.value
    const matchesTeam = !selectedTeam.value || player.team === selectedTeam.value
    return matchesSearch && matchesPosition && matchesTeam
  })
})
</script>

<template>
  <div class="page">
    <h1>Zoznam hráčov</h1>

    <!-- Obojsmerné napojenie filtra na lokálne premenné cez v-model -->
    <PlayerFilter
      v-model:search="search"
      v-model:position="selectedPosition"
      v-model:team="selectedTeam"
      :teams="teams"
    />

    <!-- Vykreslenie kariet vyfiltrovaných hráčov -->
    <div class="grid">
      <PlayerCard
        v-for="player in filteredPlayers"
        :key="player.id"
        :player="player"
        :in-team="store.isInTeam(player.id)"
        :can-afford="player.price <= store.remainingBudget"
        :is-full="store.isFull"
        @add="store.addPlayer"
        @remove="store.removePlayer"
      />
    </div>
  </div>
</template>

<style scoped>
/* Responzívna mriežka kariet */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 20px;
}
</style>