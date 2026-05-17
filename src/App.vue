<script setup lang="ts">
import viteLogoUrl from './assets/vite.svg';
import vueLogoUrl from './assets/vue.svg';
import HelloWorld from './components/HelloWorld.vue';
</script>

<template>
  <div class="fixed top-0 left-0 z-100000">
    <a href="https://vite.dev" target="_blank">
      <img :src="viteLogoUrl" class="logo" alt="Vite logo" />
    </a>
    <a href="https://vuejs.org/" target="_blank">
      <img :src="vueLogoUrl" class="logo vue" alt="Vue logo" />
    </a> 
     <HelloWorld msg="Vite + Vue" />
  </div>
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
