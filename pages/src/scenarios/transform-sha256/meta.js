export default {
  id: 'sha256',
  group: 'transform',
  order: 10,
  title: 'SHA-256',
  summary: 'POST Body 的 data 是明文的 SHA-256，十六进制。不能从摘要还原明文。',
  features: ['SHA-256', '不可逆', 'hex'],
  expect: [
    '抓包详情里能看到 data 是十六进制摘要。',
    '这种算法不能还原明文，详情里会提示不可逆。',
  ],
}
