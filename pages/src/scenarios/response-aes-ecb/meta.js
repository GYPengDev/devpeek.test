export default {
  id: 'aes-ecb',
  group: 'response',
  order: 2,
  title: 'AES-ECB',
  summary: '响应 JSON.data 为 AES-128-ECB 密文。密钥与请求侧 AES-ECB 页相同。',
  features: ['响应解密', 'AES-ECB', 'JSON 字段'],
  proxy: '系统代理到 DevPeek。只看 GET /api/response/aes-ecb。',
  expect: [
    '抓包出现 GET /api/response/aes-ecb，响应 data 是密文',
    '参数转换打开「响应」，目标 JSON 字段 data，算法 AES-ECB，密钥按页上复制',
    '详情「参数转换」产出 hello-devpeek',
  ],
}
