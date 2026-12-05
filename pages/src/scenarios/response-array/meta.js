export default {
  id: 'array',
  group: 'response',
  order: 23,
  title: '数组路径',
  summary: '密文在 list[0].data。DevPeek 目前不解密数组里的字段。',
  features: ['响应解密', '数组', '暂不支持'],
  algo: 'aes-gcm',
  target: '响应 JSON → list.0.data（暂不支持）',
  sendHint: '响应形如 {"ok":true,"list":[{"data":"<密文>"}]}。',
  expect: [
    '字段列表里不会出现 list.0.data。',
    '手填 list.0.data 也解不开。同一套 AES-GCM 密钥在嵌套字段那一页可以解开。',
  ],
}
