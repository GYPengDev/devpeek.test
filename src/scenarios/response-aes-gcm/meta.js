export default {
  id: 'aes-gcm',
  group: 'response',
  order: 4,
  title: 'AES-GCM',
  summary: '响应 JSON.data 为 AES-128-GCM 密文，Auth Tag 拼在密文末尾再 Base64。',
  features: ['响应解密', 'AES-GCM', 'JSON 字段'],
  proxy: '系统代理到 DevPeek。只看 GET /api/response/aes-gcm。',
  expect: [
    '抓包出现 GET /api/response/aes-gcm，响应 data 是密文',
    '参数转换打开「响应」，目标 JSON 字段 data，Nonce / Tag 与请求侧 AES-GCM 页相同',
    '详情「参数转换」产出 hello-devpeek',
  ],
}
