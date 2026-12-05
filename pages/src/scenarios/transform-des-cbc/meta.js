export default {
  id: 'des-cbc',
  group: 'transform',
  order: 5,
  title: 'DES-CBC',
  summary: 'DES-CBC，8 字节 Key 和 IV。密文在 POST Body 的 data。部分环境默认关闭 DES，DevPeek 若解不开，先确认本机允许这个算法。',
  features: ['DES-CBC', 'PKCS#7', '可逆'],
  expect: [
    '抓包详情的「参数转换」里，原始值是密文，产出是你填的明文。',
    '开启重新加密后，可以在调试 API 里改明文再发送。',
  ],
}
