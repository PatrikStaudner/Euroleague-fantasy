<script setup>
import { RouterView } from 'vue-router'
import Navbar from './components/Navbar.vue'
</script>

<template>
  <Navbar />
  <main class="container">
    <RouterView />
  </main>
</template>

<style>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: Arial, sans-serif;
  background-color: #0d1117;
  color: #e6edf3;
}

.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 32px 20px;
}

.page h1 {
  margin-bottom: 12px;
  color: #ff6b00;
}
</style>