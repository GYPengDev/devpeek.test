<template>
  <div class="workbench">
    <ScenarioNav />
    <main class="main">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import ScenarioNav from '../components/ScenarioNav.vue'
</script>
