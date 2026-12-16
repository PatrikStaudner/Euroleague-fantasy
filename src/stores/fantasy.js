import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

// Globálny Pinia store pre správu Fantasy zostavy a rozpočtu naprieč celou aplikáciou
export const useFantasyStore = defineStore('fantasy', () => {
  const maxBudget = 100
  const maxPlayers = 5

  // Pri spustení načíta uloženú zostavu z localStorage (ak existuje)
  const savedTeam = localStorage.getItem('euroleague_team')
  const myTeam = ref(savedTeam ? JSON.parse(savedTeam) : [])

  // Súčet cien všetkých vybraných hráčov
  const spentBudget = computed(() => {
    return myTeam.value.reduce((sum, player) => sum + player.price, 0)
  })

  // Zostávajúci rozpočet
  const remainingBudget = computed(() => {
    return maxBudget - spentBudget.value
  })

  // Kontrola, či už má používateľ vybraných max. 5 hráčov
  const isFull = computed(() => {
    return myTeam.value.length >= maxPlayers
  })

  // Zistí, či je konkrétny hráč už v zostave
  function isInTeam(playerId) {
    return myTeam.value.some((p) => p.id === playerId)
  }

  // Uloží aktuálne pole hráčov do localStorage ako JSON text
  function saveToStorage() {
    localStorage.setItem('euroleague_team', JSON.stringify(myTeam.value))
  }

  // Pridá hráča len ak nie je v tíme, tím nie je plný a stačí rozpočet
  function addPlayer(player) {
    if (isInTeam(player.id) || isFull.value || player.price > remainingBudget.value) {
      return
    }
    myTeam.value.push(player)
    saveToStorage()
  }

  // Odstráni hráča zo zostavy podľa jeho ID
  function removePlayer(playerId) {
    myTeam.value = myTeam.value.filter((p) => p.id !== playerId)
    saveToStorage()
  }

  // Vymaže celú zostavu naraz
  function clearTeam() {
    myTeam.value = []
    saveToStorage()
  }

  return {
    maxBudget,
    maxPlayers,
    myTeam,
    spentBudget,
    remainingBudget,
    isFull,
    isInTeam,
    addPlayer,
    removePlayer,
    clearTeam
  }
})