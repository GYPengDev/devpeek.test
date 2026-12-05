export default {
  id: 'md5',
  group: 'transform',
  order: 9,
  title: 'MD5',
  summary: 'POST Body 的 data 是明文的 MD5，十六进制。不能从摘要还原明文。',
  features: ['MD5', '不可逆', 'hex'],
  expect: [
    '抓包详情里能看到 data 是十六进制摘要。',
    '这种算法不能还原明文，详情里会提示不可逆。',
  ],
}
