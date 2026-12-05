export default {
  id: 'octet',
  group: 'response',
  order: 24,
  title: 'octet-stream',
  summary: '正文仍是 {"data":"<密文>"}，但 Content-Type 为 application/octet-stream。当前会整段跳过响应解密。',
  features: ['响应解密', 'octet-stream', '预期跳过'],
  algo: 'aes-gcm',
  target: '响应 JSON → data（当前会跳过）',
  sendHint: '响应体是 JSON 字符串，头是 application/octet-stream。',
  proxy: '系统代理到 DevPeek。只看 GET /api/response-shape/octet。',
  expect: [
    '抓包出现 GET /api/response-shape/octet，Content-Type 为 application/octet-stream',
    '详情不应出现成功的响应「参数转换」（设计上跳过二进制类型）',
    '把类型改成 json 的对照页（AES-GCM）同一套密钥能解开，用来确认不是密钥错了',
  ],
}
