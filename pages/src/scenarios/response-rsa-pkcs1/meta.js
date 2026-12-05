export default {
  id: 'rsa-pkcs1',
  group: 'response',
  order: 7,
  title: 'RSA PKCS#1',
  summary: '响应 JSON.data 为 RSA PKCS#1 密文。Node 20 起私钥解密 PKCS#1 可能被禁，以 DevPeek 实际结果为准。',
  features: ['响应解密', 'RSA', 'PKCS#1'],
  proxy: '系统代理到 DevPeek。只看 GET /api/response/rsa-pkcs1。',
  expect: [
    '抓包出现 GET /api/response/rsa-pkcs1，响应 data 是密文',
    '参数转换打开「响应」，目标 JSON 字段 data，填充 PKCS#1，私钥用页上 PEM',
    '详情「参数转换」产出 hello-devpeek（Node 禁用 PKCS#1 解密时记下失败即可）',
  ],
}
