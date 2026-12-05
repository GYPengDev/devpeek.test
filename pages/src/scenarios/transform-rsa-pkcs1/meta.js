export default {
  id: 'rsa-pkcs1',
  group: 'transform',
  order: 7,
  title: 'RSA PKCS#1',
  summary: 'RSA 公钥加密、私钥解密，填充 PKCS#1。页上的 PEM 可以直接复制。部分环境会禁用 PKCS#1 私钥解密，解不开时换 OAEP 这一页。',
  features: ['RSA', 'PKCS#1', '公私钥'],
  expect: [
    '抓包详情的「参数转换」里，原始值是密文，产出是你填的明文。',
    '开启重新加密后，可以在调试 API 里改明文再发送。',
  ],
}
