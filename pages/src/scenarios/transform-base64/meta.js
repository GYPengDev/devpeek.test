export default {
  id: 'base64',
  group: 'transform',
  order: 1,
  title: 'Base64',
  summary: 'POST Body 的 data 是 UTF-8 明文的 Base64。',
  features: ['Base64', 'Body JSON', '可逆'],
  expect: [
    '抓包详情的「参数转换」里，原始值是密文，产出是你填的明文。',
    '开启重新加密后，可以在调试 API 里改明文再发送。',
  ],
}
