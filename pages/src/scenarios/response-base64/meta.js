export default {
  id: 'base64',
  group: 'response',
  order: 1,
  title: 'Base64',
  summary: 'GET 请求没有密文。响应 JSON 的 data 是明文的 Base64。',
  features: ['响应解密', 'Base64', 'JSON 字段'],
  expect: [
    '抓包详情的「参数转换」里，响应原始值是密文，产出是你填的明文。',
    '请求本身没有密文。',
  ],
}
