export default {
  id: 'rsa-pkcs1',
  group: 'response',
  order: 7,
  title: 'RSA PKCS#1',
  summary: '响应 JSON 的 data 是 RSA PKCS#1 密文。部分环境会禁用 PKCS#1 私钥解密，解不开时换 OAEP 这一页。',
  features: ['响应解密', 'RSA', 'PKCS#1'],
  expect: [
    '抓包详情的「参数转换」里，响应原始值是密文，产出是你填的明文。',
    '请求本身没有密文。',
  ],
}
