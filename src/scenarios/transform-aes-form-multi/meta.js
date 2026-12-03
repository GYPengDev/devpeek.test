export default {
  id: 'aes-form-multi',
  group: 'transform',
  order: 3.5,
  title: 'AES 多参数 Form',
  summary:
    '请求、响应都是 x-www-form-urlencoded。token/userId 用密钥 A，payload/extra 用密钥 B；回包 session/profile 用 A，ticket/meta 用 B。',
  features: ['AES-ECB', 'Form Data', '双密钥', '请求+响应'],
  proxy:
    '系统代理或手动代理到 DevPeek。只看 POST /api/transform/aes-form-multi，可忽略 /api/crypto/pack-form-multi。',
  expect: [
    '抓包出现 POST /api/transform/aes-form-multi，请求体四个密文字段 + note 明文',
    '建两条 AES-ECB 加解密（密钥 A / 密钥 B），再对四个请求字段、四个响应字段各配参数转换',
    '请求体预览应是表单：token/userId/payload/extra 为明文，note 仍是明文',
    '响应体预览应是表单：session/profile/ticket/meta 为明文',
  ],
}
