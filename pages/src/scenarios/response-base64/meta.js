export default {
  id: 'base64',
  group: 'response',
  order: 1,
  title: 'Base64',
  summary: 'GET 请求无密文，响应 JSON.data 是明文的 Base64。用来先跑通响应参数转换。',
  features: ['响应解密', 'Base64', 'JSON 字段'],
  proxy: '系统代理到 DevPeek。只看 GET /api/response/base64。',
  expect: [
    '抓包出现 GET /api/response/base64，请求无密文，响应 data 是 Base64',
    '参数转换打开「响应」，目标选 JSON 字段 data，算法 Base64',
    '详情响应体切到「参数转换」，产出 hello-devpeek（或你改过的明文）',
  ],
}
