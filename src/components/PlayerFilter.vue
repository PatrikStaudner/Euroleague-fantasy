<script setup>
// Aktuálne hodnoty filtrov a zoznam všetkých tímov prijaté z PlayersView
defineProps({
  search: String,
  position: String,
  team: String,
  teams: Array
})

// Udalosti pre obojsmerné prepojenie (v-model) s rodičovským komponentom
const emit = defineEmits(['update:search', 'update:position', 'update:team'])
</script>

<template>
  <div class="filters">
    <!-- Vyhľadávanie podľa mena hráča -->
    <input
      type="text"
      placeholder="Hľadať hráča..."
      :value="search"
      @input="emit('update:search', $event.target.value)"
    />

    <!-- Filtrovanie podľa basketbalovej pozície -->
    <select
      :value="position"
      @change="emit('update:position', $event.target.value)"
    >
      <option value="">Všetky pozície</option>
      <option value="PG">PG</option>
      <option value="SG">SG</option>
      <option value="SF">SF</option>
      <option value="PF">PF</option>
      <option value="C">C</option>
    </select>

    <!-- Filtrovanie podľa klubu (možnosti sa generujú automaticky cez v-for) -->
    <select
      :value="team"
      @change="emit('update:team', $event.target.value)"
    >
      <option value="">Všetky tímy</option>
      <option v-for="t in teams" :key="t" :value="t">{{ t }}</option>
    </select>
  </div>
</template>

<style scoped>
.filters {
  display: flex;
  gap: 12px;
  margin: 20px 0;
  flex-wrap: wrap;
}

.filters input,
.filters select {
  padding: 10px 14px;
  background-color: #161b22;
  border: 1px solid #30363d;
  border-radius: 6px;
  color: #e6edf3;
  font-size: 14px;
}

.filters input {
  flex: 1;
  min-width: 200px;
}
</style>