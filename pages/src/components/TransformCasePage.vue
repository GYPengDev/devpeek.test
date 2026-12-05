<template>
  <div>
    <ScenarioHeader :meta="meta" />
    <section class="panel">
      <h3>在 DevPeek 里这样配</h3>
      <p class="summary">先建一条加解密配置，再对 <code>POST {{ path }}</code> 的 Body 字段 <code>data</code> 做参数转换。下面的参数可以复制。</p>
      <dl class="param-list">
        <template v-for="row in caseConfig.ruleParams" :key="row.label">
          <dt>{{ row.label }}</dt>
          <dd>
            <pre class="param-value">{{ row.value }}</pre>
            <button class="btn" type="button" @click="copy(row.value)">复制</button>
          </dd>
        </template>
      </dl>
    </section>
    <section class="panel">
      <h3>发送</h3>
      <div class="form-grid">
        <label for="plain">明文</label>
        <textarea id="plain" v-model="plain" rows="3" />
      </div>
      <p class="summary">即将放入 <code>data</code> 的{{ previewLabel }}。准备密文的请求可以不看，DevPeek 里看下面这次发送。</p>
      <pre class="cipher-preview">{{ cipher || '准备中…' }}</pre>
      <div class="actions">
        <button class="btn primary" type="button" :disabled="!cipher" @click="send">
          POST {{ path }}
        </button>
      </div>
    </section>
    <RequestLog :entries="logs" />
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import ScenarioHeader from './ScenarioHeader.vue'
import RequestLog from './RequestLog.vue'
import { apiRequest } from '../lib/api.js'
import { DEFAULT_PLAIN, TRANSFORM_CASES } from '../lib/transformCases.js'

const props = defineProps({
  meta: { type: Object, required: true },
})

const caseConfig = TRANSFORM_CASES[props.meta.id]
const path = `/api/transform/${props.meta.id}`
const plain = ref(DEFAULT_PLAIN)
const cipher = ref('')
const logs = ref([])

const previewLabel = computed(() => (caseConfig.reversible ? '密文' : '摘要'))

let packTimer = 0

async function refreshCipher() {
  const result = await apiRequest('POST', '/api/crypto/pack', {
    body: { id: props.meta.id, plain: plain.value },
  })
  cipher.value = result.json?.cipher || ''
  if (!result.ok) {
    logs.value.unshift({
      ...result,
      summary: result.error || result.summary || '准备密文失败',
    })
  }
}

function scheduleRefresh() {
  clearTimeout(packTimer)
  packTimer = window.setTimeout(refreshCipher, 200)
}

async function send() {
  if (!cipher.value) await refreshCipher()
  logs.value.unshift(await apiRequest('POST', path, {
    body: {
      data: cipher.value,
      algorithm: caseConfig.algorithmId,
      scene: props.meta.id,
    },
  }))
}

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    /* ignore */
  }
}

onMounted(refreshCipher)
watch(plain, scheduleRefresh)
</script>
