export default {
  id: '3des-cbc',
  group: 'response',
  order: 6,
  title: '3DES-CBC',
  summary: '响应 JSON.data 为 3DES-CBC 密文。密钥 24 字节，与请求侧 3DES 页相同。',
  features: ['响应解密', '3DES-CBC', 'JSON 字段'],
  proxy: '系统代理到 DevPeek。只看 GET /api/response/3des-cbc。',
  expect: [
    '抓包出现 GET /api/response/3des-cbc，响应 data 是密文',
    '参数转换打开「响应」，目标 JSON 字段 data，Key / IV 按页上复制',
    '详情「参数转换」产出 hello-devpeek',
  ],
}
