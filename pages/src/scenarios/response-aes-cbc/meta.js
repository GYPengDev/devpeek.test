export default {
  id: 'aes-cbc',
  group: 'response',
  order: 3,
  title: 'AES-CBC',
  summary: '响应 JSON 的 data 是 AES-128-CBC 密文。密钥与请求解密里的 AES-CBC 相同。',
  features: ['响应解密', 'AES-CBC', 'JSON 字段'],
  expect: [
    '抓包详情的「参数转换」里，响应原始值是密文，产出是你填的明文。',
    '请求本身没有密文。',
  ],
}
