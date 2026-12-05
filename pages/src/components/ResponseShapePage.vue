<template>
  <div>
    <ScenarioHeader :meta="meta" />
    <section class="panel">
      <h3>在 DevPeek 里这样配</h3>
      <p class="summary">
        算法用 AES-GCM（与请求侧 AES-GCM 页同一套密钥）。本页测的是<strong>响应落点</strong>，不是算法本身。
        对 <code>GET {{ path }}</code> 配响应转换，目标见下。
      </p>
      <dl class="param-list">
        <template v-for="row in ruleParams" :key="row.label">
          <dt>{{ row.label }}</dt>
          <dd>
            <pre class="param-value">{{ row.value }}</pre>
            <button class="btn" type="button" @click="copy(row.value)">复制</button>
          </dd>
        </template>
      </dl>
    </section>
    <section class="panel">
      <h3>发请求</h3>
      <p class="summary">{{ meta.sendHint }}</p>
      <div class="actions">
        <button class="btn primary" type="button" @click="send">GET {{ path }}</button>
      </div>
    </section>
    <RequestLog :entries="logs" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ScenarioHeader from './ScenarioHeader.vue'
import RequestLog from './RequestLog.vue'
import { apiRequest } from '../lib/api.js'
import { responseRuleParams } from '../lib/transformCases.js'

const props = defineProps({
  meta: { type: Object, required: true },
})

const path = `/api/response-shape/${props.meta.id}`
const ruleParams = responseRuleParams(props.meta.algo || 'aes-gcm', props.meta.target)
const logs = ref([])

async function send() {
  logs.value.unshift(await apiRequest('GET', path, {
    query: { algo: props.meta.algo || 'aes-gcm' },
  }))
}

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    /* ignore */
  }
}
</script>
