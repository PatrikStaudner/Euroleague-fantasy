<script setup>
import { RouterLink } from 'vue-router'

// Dáta a stavy, ktoré karta prijíma od rodiča (PlayersView alebo FantasyView)
defineProps({
  player: {
    type: Object,
    required: true
  },
  inTeam: {
    type: Boolean,
    default: false
  },
  canAfford: {
    type: Boolean,
    default: true
  },
  isFull: {
    type: Boolean,
    default: false
  }
})

// Udalosti, ktoré karta posiela naspäť rodičovi po kliknutí na tlačidlo
const emit = defineEmits(['add', 'remove'])
</script>

<template>
  <div class="card">
    <div class="card-header">
      <span class="position">{{ player.position }}</span>
      <span class="price">{{ player.price }}M</span>
    </div>

    <!-- Kliknutie na meno otvorí dynamickú stránku s detailom hráča -->
    <RouterLink :to="'/player/' + player.id" class="name">{{ player.name }}</RouterLink>
    <p class="team">{{ player.team }}</p>

    <div class="stats">
      <div><strong>{{ player.ppg }}</strong><span>PPG</span></div>
      <div><strong>{{ player.rpg }}</strong><span>RPG</span></div>
      <div><strong>{{ player.apg }}</strong><span>APG</span></div>
      <div><strong>{{ player.pir }}</strong><span>PIR</span></div>
    </div>

    <!-- Podmienené tlačidlo: ak je hráč v tíme, dá sa odobrať; inak pridať -->
    <div class="actions">
      <button
        v-if="inTeam"
        class="btn btn-remove"
        @click="emit('remove', player.id)"
      >
        Odobrať zo zostavy
      </button>
      <button
        v-else
        class="btn btn-add"
        :disabled="!canAfford || isFull"
        @click="emit('add', player)"
      >
        {{ isFull ? 'Tím je plný' : !canAfford ? 'Málo rozpočtu' : 'Pridať do zostavy' }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.card {
  background-color: #161b22;
  border: 1px solid #30363d;
  border-radius: 10px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.position {
  background-color: #21262d;
  color: #ff6b00;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: bold;
}

.price {
  font-size: 16px;
  font-weight: bold;
  color: #3fb950;
}

.name {
  font-size: 18px;
  color: #e6edf3;
  text-decoration: none;
  font-weight: bold;
}

.team {
  font-size: 14px;
  color: #8b949e;
  margin-top: -6px;
}

.stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  background-color: #0d1117;
  padding: 10px;
  border-radius: 8px;
  text-align: center;
}

.stats div {
  display: flex;
  flex-direction: column;
}

.stats strong {
  font-size: 15px;
  color: #e6edf3;
}

.stats span {
  font-size: 11px;
  color: #8b949e;
}

.btn {
  width: 100%;
  padding: 10px;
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