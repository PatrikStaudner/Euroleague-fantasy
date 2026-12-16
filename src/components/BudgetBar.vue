<script setup>
import { computed } from 'vue'

// Prijímame minutý rozpočet a maximálny limit (100M) z FantasyView cez props
const props = defineProps({
  spent: {
    type: Number,
    required: true
  },
  max: {
    type: Number,
    required: true
  }
})

// Computed automaticky prepočíta percento pre šírku progress baru (max 100%)
const percentage = computed(() => {
  return Math.min((props.spent / props.max) * 100, 100)
})
</script>

<template>
  <div class="budget-box">
    <div class="budget-info">
      <span>Minutý rozpočet: <strong>{{ spent }}M / {{ max }}M</strong></span>
      <span>Zostáva: <strong class="green">{{ max - spent }}M</strong></span>
    </div>
    <div class="bar-bg">
      <!-- Dynamická šírka oranžového pásika podľa vypočítaného percenta -->
      <div class="bar-fill" :style="{ width: percentage + '%' }"></div>
    </div>
  </div>
</template>

<style scoped>
.budget-box {
  background-color: #161b22;
  border: 1px solid #30363d;
  border-radius: 10px;
  padding: 16px;
  margin: 20px 0;
}

.budget-info {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  font-size: 14px;
  color: #8b949e;
}

.budget-info strong {
  color: #e6edf3;
}

.budget-info .green {
  color: #3fb950;
}

.bar-bg {
  width: 100%;
  height: 10px;
  background-color: #0d1117;
  border-radius: 5px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  background-color: #ff6b00;
  transition: width 0.3s ease;
}
</style>