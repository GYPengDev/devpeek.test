<template>
  <header class="scenario-header">
    <h1>{{ meta.title }}</h1>
    <p class="summary">{{ meta.summary }}</p>
    <div class="chips">
      <span v-for="feature in meta.features || []" :key="feature" class="chip">{{ feature }}</span>
    </div>
    <p v-if="meta.proxy" class="hint">{{ meta.proxy }}</p>
    <ol v-if="meta.expect?.length" class="expect">
      <li v-for="item in meta.expect" :key="item">{{ item }}</li>
    </ol>
  </header>
</template>

<script setup>
defineProps({
  meta: { type: Object, required: true },
})
</script>
