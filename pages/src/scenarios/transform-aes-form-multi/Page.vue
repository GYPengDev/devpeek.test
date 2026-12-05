<template>
  <div>
    <ScenarioHeader :meta="meta" />
    <section class="panel">
      <h3>在 DevPeek 里这样配</h3>
      <p class="summary">
        两条 AES-ECB 加解密，再给
        <code>POST {{ path }}</code>
        配 4 条请求转换 + 4 条响应转换（可写在同一条规则的 apply / responseApply）。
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
      <h3>发 Form 密文</h3>
      <div v-for="field in requestFields" :key="field.key" class="form-grid">
        <label :for="field.key">{{ field.key }}（密钥 {{ field.group }}）</label>
        <textarea :id="field.key" v-model="plains[field.key]" rows="2" />
      </div>
      <p class="summary">即将 POST 的 urlencoded 正文（<code>note</code> 不加密）：</p>
      <pre class="cipher-preview">{{ bodyPreview || '准备中…' }}</pre>
      <div class="actions">
        <button class="btn primary" type="button" :disabled="!ready" @click="send">
          POST {{ path }}
        </button>
      </div>
    </section>
    <RequestLog :entries="logs" />
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref, watch } from 'vue'
import ScenarioHeader from '../../components/ScenarioHeader.vue'
import RequestLog from '../../components/RequestLog.vue'
import { apiRequest } from '../../lib/api.js'
import {
  AES_FORM_KEY_A,
  AES_FORM_KEY_B,
  AES_FORM_REQUEST_FIELDS,
  AES_FORM_RESPONSE_FIELDS,
} from '../../lib/aesFormMulti.js'
import meta from './meta.js'

const path = '/api/transform/aes-form-multi'
const requestFields = AES_FORM_REQUEST_FIELDS
const plains = reactive(
  Object.fromEntries(AES_FORM_REQUEST_FIELDS.map((field) => [field.key, field.defaultPlain])),
)
const ciphers = ref({})
const logs = ref([])
let packTimer = 0

const ready = computed(() =>
  AES_FORM_REQUEST_FIELDS.every((field) => ciphers.value[field.key]),
)

const bodyPreview = computed(() => {
  if (!ready.value) return ''
  const params = new URLSearchParams()
  for (const field of AES_FORM_REQUEST_FIELDS) {
    params.set(field.key, ciphers.value[field.key])
  }
  params.set('note', 'plain-ok')
  return params.toString()
})

const ruleParams = [
  { label: '算法', value: 'AES-ECB' },
  { label: '密钥 A（token / userId · session / profile）', value: AES_FORM_KEY_A },
  { label: '密钥 B（payload / extra · ticket / meta）', value: AES_FORM_KEY_B },
  { label: '密钥编码', value: 'utf8' },
  { label: '密文输入编码', value: 'base64' },
  { label: '填充', value: 'PKCS#7' },
  {
    label: '请求字段',
    value: AES_FORM_REQUEST_FIELDS.map((f) => `${f.key} → 密钥 ${f.group}`).join('\n'),
  },
  {
    label: '响应字段',
    value: AES_FORM_RESPONSE_FIELDS.map((f) => `${f.key} → 密钥 ${f.group}`).join('\n'),
  },
  { label: '正文类型', value: 'application/x-www-form-urlencoded' },
]

async function refreshCiphers() {
  const result = await apiRequest('POST', '/api/crypto/pack-form-multi', {
    body: { plains: { ...plains } },
  })
  ciphers.value = result.json?.ciphers || {}
  if (!result.ok) {
    logs.value.unshift({
      ...result,
      summary: result.error || result.summary || '准备密文失败',
    })
  }
}

function scheduleRefresh() {
  clearTimeout(packTimer)
  packTimer = window.setTimeout(refreshCiphers, 200)
}

async function send() {
  if (!ready.value) await refreshCiphers()
  logs.value.unshift(
    await apiRequest('POST', path, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      rawBody: bodyPreview.value,
    }),
  )
}

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    /* ignore */
  }
}

onMounted(refreshCiphers)
watch(plains, scheduleRefresh, { deep: true })
</script>
