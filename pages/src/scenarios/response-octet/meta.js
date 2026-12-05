export default {
  id: 'octet',
  group: 'response',
  order: 24,
  title: 'octet-stream',
  summary: '正文仍是 {"data":"<密文>"}，但 Content-Type 是 application/octet-stream。DevPeek 目前会跳过这种响应。',
  features: ['响应解密', 'octet-stream', '暂不支持'],
  algo: 'aes-gcm',
  target: '响应 JSON → data（暂不支持）',
  sendHint: '响应体是 JSON 字符串，头是 application/octet-stream。',
  expect: [
    '抓包详情里不会出现成功的响应解密。',
    '同一套密钥在响应解密的 AES-GCM 页可以解开，用来确认不是密钥填错。',
  ],
}
