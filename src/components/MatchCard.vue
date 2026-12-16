<script setup>
// Komponent prijima objekt jedneho zapasu z rodica (HomeView) cez props
defineProps({
  match: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <div class="match-card">
    <div class="match-meta">
      <span>{{ match.date }}</span>
      <span>{{ match.arena }}</span>
    </div>
    <div class="teams">
      <strong>{{ match.home }}</strong>
      <span class="vs">VS</span>
      <strong>{{ match.away }}</strong>
    </div>
  </div>
</template>

<style scoped>
.match-card {
  background-color: #161b22;
  border: 1px solid #30363d;
  border-radius: 10px;
  padding: 16px;
}

.match-meta {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #8b949e;
  margin-bottom: 10px;
}

.teams {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 16px;
  color: #e6edf3;
}

.vs {
  color: #ff6b00;
  font-weight: bold;
  font-size: 13px;
}
</style>