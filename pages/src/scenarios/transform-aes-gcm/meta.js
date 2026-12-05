export default {
  id: 'aes-gcm',
  group: 'transform',
  order: 4,
  title: 'AES-GCM',
  summary: 'AES-128-GCM。12 字节 Nonce，16 字节 Auth Tag 接在密文末尾，再做 Base64。密文在 POST Body 的 data。',
  features: ['AES-GCM', 'Tag 拼接', '可逆'],
  expect: [
    '抓包详情的「参数转换」里，原始值是密文，产出是你填的明文。',
    '开启重新加密后，可以在调试 API 里改明文再发送。',
  ],
}
