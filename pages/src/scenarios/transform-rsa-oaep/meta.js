export default {
  id: 'rsa-oaep',
  group: 'transform',
  order: 8,
  title: 'RSA OAEP',
  summary: '同一对演示密钥，填充是 OAEP + SHA-256。加解密配置里的填充要和这一页一致。密文在 POST Body 的 data。',
  features: ['RSA', 'OAEP', 'SHA-256'],
  expect: [
    '抓包详情的「参数转换」里，原始值是密文，产出是你填的明文。',
    '开启重新加密后，可以在调试 API 里改明文再发送。',
  ],
}
