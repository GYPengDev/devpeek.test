<template>
  <header class="scenario-header">
    <h1>{{ meta.title }}</h1>
    <p class="summary">{{ meta.summary }}</p>
    <div class="chips">
      <span v-for="feature in meta.features || []" :key="feature" class="chip">{{ feature }}</span>
    </div>
    <div v-if="meta.expect?.length" class="expect">
      <p>发送后</p>
      <ol>
        <li v-for="item in meta.expect" :key="item">{{ item }}</li>
      </ol>
    </div>
  </header>
</template>

<script setup>
defineProps({
  meta: { type: Object, required: true },
})
</script>
