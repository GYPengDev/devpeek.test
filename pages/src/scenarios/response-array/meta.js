export default {
  id: 'array',
  group: 'response',
  order: 23,
  title: '数组路径',
  summary: '密文在 list[0].data。当前响应 JSON 路径不进数组，本页用来确认这个边界。',
  features: ['响应解密', '数组', '预期失败'],
  algo: 'aes-gcm',
  target: '响应 JSON → list.0.data（当前不支持）',
  sendHint: '响应形如 {"ok":true,"list":[{"data":"<密文>"}]}。',
  proxy: '系统代理到 DevPeek。只看 GET /api/response-shape/array。',
  expect: [
    '抓包出现 GET /api/response-shape/array，密文在 list[0].data',
    '字段勾选列表不应出现 list.0.data（根是对象但路径进了数组）',
    '手填 list.0.data 也无法解密；这是已知边界，不是配错',
  ],
}
