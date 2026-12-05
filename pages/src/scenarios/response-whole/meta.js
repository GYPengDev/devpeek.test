export default {
  id: 'whole',
  group: 'response',
  order: 20,
  title: '整段密文',
  summary: '响应整段就是 AES-GCM 密文，Content-Type 为 text/plain，没有 JSON。',
  features: ['响应解密', '整段', 'AES-GCM'],
  algo: 'aes-gcm',
  target: '响应整段正文',
  sendHint: '响应 Content-Type 为 text/plain，正文全是 Base64 密文。',
  expect: [
    '参数转换的目标选响应整段正文，字段路径留空。',
    '抓包详情里的产出是明文 hello-devpeek。',
  ],
}
