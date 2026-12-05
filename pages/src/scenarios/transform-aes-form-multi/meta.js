export default {
  id: 'aes-form-multi',
  group: 'transform',
  order: 3.5,
  title: 'AES 多参数 Form',
  summary: '请求和响应都是表单。token、userId 用密钥 A，payload、extra 用密钥 B。回包的 session、profile 用密钥 A，ticket、meta 用密钥 B。note 不加密。',
  features: ['AES-ECB', 'Form Data', '双密钥'],
  expect: [
    '抓包详情里，四个请求字段和四个响应字段都会解成你填的明文，note 仍是明文。',
    '开启重新加密后，可以在调试 API 里改这些明文字段再发送。',
  ],
}
