export default {
  id: 'aes-ecb',
  group: 'transform',
  order: 2,
  title: 'AES-ECB',
  summary: 'AES-128-ECB，PKCS#7，密文 Base64。没有 IV，只填 16 字节 Key。密文在 POST Body 的 data。',
  features: ['AES-ECB', 'PKCS#7', '可逆'],
  expect: [
    '抓包详情的「参数转换」里，原始值是密文，产出是你填的明文。',
    '开启重新加密后，可以在调试 API 里改明文再发送。',
  ],
}
