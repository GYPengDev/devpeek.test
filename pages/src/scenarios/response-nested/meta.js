export default {
  id: 'nested',
  group: 'response',
  order: 21,
  title: '嵌套字段',
  summary: '密文在 result.data，不是根上的 data。',
  features: ['响应解密', '嵌套路径', 'AES-GCM'],
  algo: 'aes-gcm',
  target: '响应 JSON → result.data',
  sendHint: '响应形如 {"ok":true,"result":{"data":"<密文>"}}。',
  expect: [
    '参数转换的目标字段填 result.data。只配根字段 data 解不出来。',
    '抓包详情里的产出是明文 hello-devpeek。',
  ],
}
