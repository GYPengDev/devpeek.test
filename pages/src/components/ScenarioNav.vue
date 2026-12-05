<template>
  <aside class="nav">
    <div class="nav-brand">
      <router-link to="/" class="nav-item" style="padding: 0; background: none; box-shadow: none">
        <p class="brand">DevPeek 功能测试</p>
      </router-link>
      <p>左侧选场景，右侧发真实流量。对照 DevPeek 抓包 / Mock / 转发。</p>
    </div>
    <div class="nav-search">
      <input v-model="keyword" type="search" placeholder="搜索场景或功能点" />
    </div>
    <div class="nav-groups">
      <section v-for="group in visibleGroups" :key="group.id" class="nav-group">
        <button class="nav-group-title" type="button" @click="toggle(group.id)">
          <span>{{ group.title }}</span>
          <span>{{ collapsed[group.id] ? '+' : '–' }}</span>
        </button>
        <div v-if="!collapsed[group.id]">
          <router-link
            v-for="item in group.items"
            :key="item.path"
            :to="item.path"
            class="nav-item"
            :class="{ active: route.path === item.path }"
          >
            <strong>{{ item.title }}</strong>
            <span>{{ (item.features || []).slice(0, 3).join(' · ') }}</span>
          </router-link>
        </div>
      </section>
    </div>
  </aside>
</template>

<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { groups, scenarios } from '../catalog.js'

const STORAGE_KEY = 'devpeek-test:nav-collapsed'
const route = useRoute()
const keyword = ref('')
const collapsed = reactive(loadCollapsed())

function loadCollapsed() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
  } catch {
    return {}
  }
}

watch(collapsed, () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(collapsed))
}, { deep: true })

function toggle(id) {
  collapsed[id] = !collapsed[id]
}

const visibleGroups = computed(() => {
  const q = keyword.value.trim().toLowerCase()
  return groups
    .map((group) => ({
      ...group,
      items: scenarios.filter((item) => {
        if (item.group !== group.id) return false
        if (!q) return true
        const blob = [item.title, item.summary, ...(item.features || [])].join(' ').toLowerCase()
        return blob.includes(q)
      }),
    }))
    .filter((group) => group.items.length)
})
</script>
