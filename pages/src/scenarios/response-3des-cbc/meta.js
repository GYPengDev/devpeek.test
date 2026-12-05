export default {
  id: '3des-cbc',
  group: 'response',
  order: 6,
  title: '3DES-CBC',
  summary: '响应 JSON 的 data 是 3DES-CBC 密文。24 字节密钥与请求解密里的 3DES-CBC 相同。',
  features: ['响应解密', '3DES-CBC', 'JSON 字段'],
  expect: [
    '抓包详情的「参数转换」里，响应原始值是密文，产出是你填的明文。',
    '请求本身没有密文。',
  ],
}
