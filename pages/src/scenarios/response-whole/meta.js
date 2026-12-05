export default {
  id: 'whole',
  group: 'response',
  order: 20,
  title: '整段密文',
  summary: '响应整段就是 AES-GCM 密文字符串（text/plain），没有 JSON 外壳。用来测「响应整段正文」。',
  features: ['响应解密', '整段', 'AES-GCM'],
  algo: 'aes-gcm',
  target: '响应整段正文',
  sendHint: '响应 Content-Type 为 text/plain，body 全是 Base64 密文。',
  proxy: '系统代理到 DevPeek。只看 GET /api/response-shape/whole。',
  expect: [
    '抓包出现 GET /api/response-shape/whole，响应体是一长串 Base64，不是 JSON',
    '参数转换打开「响应」，目标选整段正文（字段路径留空），算法 AES-GCM',
    '详情「参数转换」产出 hello-devpeek',
  ],
}
