export default {
  id: 'hmac-sha256',
  group: 'transform',
  order: 11,
  title: 'HMAC-SHA256',
  summary: '用页上的 Secret 计算 HMAC-SHA256，结果是十六进制。不能从摘要还原明文。',
  features: ['HMAC-SHA256', '不可逆', 'hex'],
  expect: [
    '抓包详情里能看到 data 是十六进制摘要。',
    '这种算法不能还原明文，详情里会提示不可逆。',
  ],
}
