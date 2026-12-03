export default {
  id: 'nested',
  group: 'response',
  order: 21,
  title: '嵌套字段',
  summary: '密文在 result.data。用来测响应 JSON 路径 result.data，不是根上的 data。',
  features: ['响应解密', '嵌套路径', 'AES-GCM'],
  algo: 'aes-gcm',
  target: '响应 JSON → result.data',
  sendHint: '响应形如 {"ok":true,"result":{"data":"<密文>"}}。',
  proxy: '系统代理到 DevPeek。只看 GET /api/response-shape/nested。',
  expect: [
    '抓包出现 GET /api/response-shape/nested，密文在 result.data',
    '参数转换打开「响应」，目标字段填 result.data（或从字段列表勾选）',
    '详情「参数转换」产出 hello-devpeek；只配根字段 data 则解不出来',
  ],
}
