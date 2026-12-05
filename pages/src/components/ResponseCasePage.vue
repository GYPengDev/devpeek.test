<template>
  <div>
    <ScenarioHeader :meta="meta" />
    <section class="panel">
      <h3>在 DevPeek 里这样配</h3>
      <p class="summary">
        先建加解密规则，再对 <code>GET {{ path }}</code> 做<strong>响应</strong>参数转换（不是请求）。
        目标为响应 JSON 字段 <code>data</code>。下面参数可点复制。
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
      <h3>发请求（响应才是密文）</h3>
      <div class="form-grid">
        <label for="plain">对照明文</label>
        <textarea id="plain" v-model="plain" rows="3" />
      </div>
      <p class="summary">服务端会把这段明文加密进响应 <code>data</code>。请求本身无密文，列表里这条是 GET。</p>
      <pre class="cipher-preview">{{ cipher || '准备中…' }}</pre>
      <div class="actions">
        <button class="btn primary" type="button" :disabled="!cipher" @click="send">
          GET {{ path }}
        </button>
      </div>
    </section>
    <RequestLog :entries="logs" />
  </div>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue'
import ScenarioHeader from './ScenarioHeader.vue'
import RequestLog from './RequestLog.vue'
import { apiRequest } from '../lib/api.js'
import { DEFAULT_PLAIN, responseRuleParams } from '../lib/transformCases.js'

const props = defineProps({
  meta: { type: Object, required: true },
})

const path = `/api/response/${props.meta.id}`
const ruleParams = responseRuleParams(props.meta.id)
const plain = ref(DEFAULT_PLAIN)
const cipher = ref('')
const logs = ref([])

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
  logs.value.unshift(await apiRequest('GET', path, {
    query: { plain: plain.value },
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
