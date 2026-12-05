export default {
  id: 'aes-cbc',
  group: 'transform',
  order: 3,
  title: 'AES-CBC',
  summary: 'AES-128-CBC，固定 Key 和 IV。密文在 POST Body 的 data。',
  features: ['AES-CBC', '固定 IV', '可逆'],
  expect: [
    '抓包详情的「参数转换」里，原始值是密文，产出是你填的明文。',
    '开启重新加密后，可以在调试 API 里改明文再发送。',
  ],
}
