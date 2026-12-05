export default {
  id: '3des-cbc',
  group: 'transform',
  order: 6,
  title: '3DES-CBC',
  summary: '3DES-CBC，24 字节 Key、8 字节 IV，密文 Base64。密文在 POST Body 的 data。',
  features: ['3DES-CBC', 'PKCS#7', '可逆'],
  expect: [
    '抓包详情的「参数转换」里，原始值是密文，产出是你填的明文。',
    '开启重新加密后，可以在调试 API 里改明文再发送。',
  ],
}
