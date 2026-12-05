<template>
  <section class="panel">
    <h3>本页请求结果</h3>
    <p v-if="!entries.length" class="log-empty">还没有发送。点上面的按钮后，这里会显示这次请求是否成功，DevPeek 抓包列表里也会出现同一条。</p>
    <div v-else class="log-list">
      <article v-for="(item, index) in entries" :key="index" class="log-item">
        <header>
          <span class="method">{{ item.method }}</span>
          <span class="status" :class="statusClass(item)">{{ item.status || 'ERR' }}</span>
          <span>{{ item.durationMs }}ms</span>
          <span class="log-url">{{ item.url }}</span>
        </header>
        <p class="log-summary">{{ item.error || item.summary }}</p>
      </article>
    </div>
  </section>
</template>

<script setup>
defineProps({
  entries: { type: Array, default: () => [] },
})

function statusClass(item) {
  if (!item.status) return 'err'
  if (item.status >= 400) return 'err'
  if (item.status >= 300) return 'warn'
  return 'ok'
}
</script>
