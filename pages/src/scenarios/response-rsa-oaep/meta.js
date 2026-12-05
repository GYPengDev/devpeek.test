export default {
  id: 'rsa-oaep',
  group: 'response',
  order: 8,
  title: 'RSA OAEP',
  summary: '响应 JSON 的 data 是 RSA OAEP SHA-256 密文。加解密配置里的填充要和这一页一致。',
  features: ['响应解密', 'RSA', 'OAEP'],
  expect: [
    '抓包详情的「参数转换」里，响应原始值是密文，产出是你填的明文。',
    '请求本身没有密文。',
  ],
}
