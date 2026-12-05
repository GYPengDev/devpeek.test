export default {
  id: 'aes-gcm',
  group: 'response',
  order: 4,
  title: 'AES-GCM',
  summary: '响应 JSON 的 data 是 AES-128-GCM 密文。Auth Tag 接在密文末尾，再做 Base64。',
  features: ['响应解密', 'AES-GCM', 'JSON 字段'],
  expect: [
    '抓包详情的「参数转换」里，响应原始值是密文，产出是你填的明文。',
    '请求本身没有密文。',
  ],
}
