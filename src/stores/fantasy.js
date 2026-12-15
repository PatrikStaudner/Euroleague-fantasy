import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useFantasyStore = defineStore('fantasy', () => {
  const maxBudget = 100
  const maxPlayers = 5

  const savedTeam = localStorage.getItem('euroleague_team')
  const myTeam = ref(savedTeam ? JSON.parse(savedTeam) : [])

  const spentBudget = computed(() => {
    return myTeam.value.reduce((sum, player) => sum + player.price, 0)
  })

  const remainingBudget = computed(() => {
    return maxBudget - spentBudget.value
  })

  const isFull = computed(() => {
    return myTeam.value.length >= maxPlayers
  })

  function isInTeam(playerId) {
    return myTeam.value.some((p) => p.id === playerId)
  }

  function saveToStorage() {
    localStorage.setItem('euroleague_team', JSON.stringify(myTeam.value))
  }

  function addPlayer(player) {
    if (isInTeam(player.id) || isFull.value || player.price > remainingBudget.value) {
      return
    }
    myTeam.value.push(player)
    saveToStorage()
  }

  function removePlayer(playerId) {
    myTeam.value = myTeam.value.filter((p) => p.id !== playerId)
    saveToStorage()
  }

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