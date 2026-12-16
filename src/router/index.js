import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import PlayersView from '../views/PlayersView.vue'
import FantasyView from '../views/FantasyView.vue'
import PlayerDetailView from '../views/PlayerDetailView.vue'

const router = createRouter({
  // Hash history (#/) zabezpečí, že na GitHub Pages nevyhodí 404 po refreshi stránky
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/players',
      name: 'players',
      component: PlayersView
    },
    {
      path: '/fantasy',
      name: 'fantasy',
      component: FantasyView
    },
    {
      // Dynamická cesta s parametrom :id pre detail konkrétneho hráča
      path: '/player/:id',
      name: 'player-detail',
      component: PlayerDetailView
    }
  ]
})

export default router