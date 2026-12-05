export default {
  id: 'rsa-oaep',
  group: 'response',
  order: 8,
  title: 'RSA OAEP',
  summary: '响应 JSON.data 为 RSA OAEP SHA-256 密文。规则里填充必须和本页一致。',
  features: ['响应解密', 'RSA', 'OAEP'],
  proxy: '系统代理到 DevPeek。只看 GET /api/response/rsa-oaep。',
  expect: [
    '抓包出现 GET /api/response/rsa-oaep，响应 data 是密文',
    '参数转换打开「响应」，目标 JSON 字段 data，填充 OAEP / SHA-256，私钥用页上 PEM',
    '详情「参数转换」产出 hello-devpeek',
  ],
}
